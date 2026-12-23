create table haiko_private.attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  challenge_id haiko_private.nonblank not null references haiko_private.challenges(id),
  attempt_number bigint not null check (attempt_number > 0),
  idempotency_key uuid not null,
  raw_answer haiko_private.nonblank not null,
  is_correct boolean not null,
  created_at timestamptz not null default now(),
  confirmed_at timestamptz not null default now(),
  unique (user_id, challenge_id, attempt_number),
  unique (user_id, idempotency_key)
);

alter table haiko_private.attempts enable row level security;

revoke all on table haiko_private.attempts
  from public, anon, authenticated, service_role;

create function haiko_private.submit_answer(
  p_challenge_id text,
  p_raw_answer text,
  p_idempotency_key uuid
)
returns jsonb
language plpgsql
volatile
security definer
set search_path = ''
as $sql$
declare
  v_user_id uuid := auth.uid();
  v_challenge haiko_private.challenges%rowtype;
  v_existing haiko_private.attempts%rowtype;
  v_attempt_number bigint;
begin
  if v_user_id is null then
    raise exception using
      errcode = 'P0001',
      message = 'HAIKO_AUTH_REQUIRED';
  end if;

  if p_challenge_id is null or btrim(p_challenge_id) = '' then
    raise exception using
      errcode = 'P0001',
      message = 'HAIKO_INVALID_CHALLENGE';
  end if;

  if p_raw_answer is null or btrim(p_raw_answer) = '' then
    raise exception using
      errcode = 'P0001',
      message = 'HAIKO_INVALID_ANSWER';
  end if;

  if p_idempotency_key is null then
    raise exception using
      errcode = 'P0001',
      message = 'HAIKO_INVALID_IDEMPOTENCY_KEY';
  end if;

  select *
  into v_challenge
  from haiko_private.challenges
  where id = p_challenge_id;

  if not found then
    raise exception using
      errcode = 'P0001',
      message = 'HAIKO_CHALLENGE_NOT_FOUND';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(v_user_id::text || ':' || p_challenge_id, 0)
  );

  select *
  into v_existing
  from haiko_private.attempts
  where user_id = v_user_id
    and idempotency_key = p_idempotency_key;

  if found then
    if v_existing.challenge_id <> p_challenge_id
      or v_existing.raw_answer <> p_raw_answer then
      raise exception using
        errcode = 'P0001',
        message = 'HAIKO_IDEMPOTENCY_CONFLICT';
    end if;

    return jsonb_build_object(
      'attempt_id', v_existing.id,
      'attempt_number', v_existing.attempt_number,
      'is_correct', v_existing.is_correct,
      'created_at', v_existing.created_at
    );
  end if;

  select coalesce(max(attempt_number), 0) + 1
  into v_attempt_number
  from haiko_private.attempts
  where user_id = v_user_id
    and challenge_id = p_challenge_id;

  insert into haiko_private.attempts (
    user_id,
    challenge_id,
    attempt_number,
    idempotency_key,
    raw_answer,
    is_correct
  )
  values (
    v_user_id,
    p_challenge_id,
    v_attempt_number,
    p_idempotency_key,
    p_raw_answer,
    btrim(
      replace(p_raw_answer, ',', '.')
    ) = btrim(
      replace(v_challenge.expected_answer, ',', '.')
    )
  )
  returning * into v_existing;

  return jsonb_build_object(
    'attempt_id', v_existing.id,
    'attempt_number', v_existing.attempt_number,
    'is_correct', v_existing.is_correct,
    'created_at', v_existing.created_at
  );
end;
$sql$;

revoke all on function haiko_private.submit_answer(text, text, uuid)
  from public, anon, authenticated, service_role;

create function public.haiko_submit_answer(
  p_challenge_id text,
  p_raw_answer text,
  p_idempotency_key uuid
)
returns jsonb
language sql
volatile
security definer
set search_path = ''
as $sql$
  select haiko_private.submit_answer(
    p_challenge_id,
    p_raw_answer,
    p_idempotency_key
  );
$sql$;

revoke all on function public.haiko_submit_answer(text, text, uuid)
  from public, anon, service_role;

grant execute on function public.haiko_submit_answer(text, text, uuid)
  to authenticated;
