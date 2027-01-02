create or replace function haiko_private.answer_numeric(p_value text)
returns numeric
language plpgsql
immutable
strict
set search_path = ''
as $sql$
declare
  v_normalized text;
  v_parts text[];
  v_numerator numeric;
  v_denominator numeric;
begin
  v_normalized := pg_catalog.regexp_replace(
    pg_catalog.replace(p_value, ',', '.'),
    '\s',
    '',
    'g'
  );

  if v_normalized !~ '^[+-]?(?:(?:[0-9]+(?:\.[0-9]+)?)|(?:\.[0-9]+))(?:/[+-]?(?:(?:[0-9]+(?:\.[0-9]+)?)|(?:\.[0-9]+)))?$' then
    return null;
  end if;

  v_parts := pg_catalog.string_to_array(v_normalized, '/');
  begin
    v_numerator := v_parts[1]::numeric;
    v_denominator := coalesce(v_parts[2]::numeric, 1::numeric);
  exception
    when invalid_text_representation or numeric_value_out_of_range then
      return null;
  end;

  if v_denominator = 0 then
    return null;
  end if;

  return v_numerator / v_denominator;
end;
$sql$;

create or replace function haiko_private.answer_is_correct(
  p_kind text,
  p_raw_answer text,
  p_expected_answer text,
  p_accepted_forms haiko_private.nonblank[]
)
returns boolean
language plpgsql
immutable
set search_path = ''
as $sql$
declare
  v_forms text[] := pg_catalog.array_append(
    coalesce(p_accepted_forms::text[], array[]::text[]),
    p_expected_answer
  );
  v_expected_numeric numeric;
  v_raw_numeric numeric;
begin
  if p_kind = 'Choix multiple' then
    return p_raw_answer = p_expected_answer;
  end if;

  v_expected_numeric := haiko_private.answer_numeric(p_expected_answer);
  if v_expected_numeric is not null then
    v_raw_numeric := haiko_private.answer_numeric(p_raw_answer);
    if v_raw_numeric is null then
      return false;
    end if;

    return exists(
      select 1
      from pg_catalog.unnest(v_forms) as form
      where haiko_private.answer_numeric(form) = v_raw_numeric
    );
  end if;

  return exists(
    select 1
    from pg_catalog.unnest(v_forms) as form
    where pg_catalog.lower(
      pg_catalog.regexp_replace(pg_catalog.btrim(form), '\s+', ' ', 'g')
    ) = pg_catalog.lower(
      pg_catalog.regexp_replace(pg_catalog.btrim(p_raw_answer), '\s+', ' ', 'g')
    )
  );
end;
$sql$;

create or replace function haiko_private.submit_answer(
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
    raise exception using errcode = 'P0001', message = 'HAIKO_AUTH_REQUIRED';
  end if;

  if p_challenge_id is null or pg_catalog.btrim(p_challenge_id) = '' then
    raise exception using errcode = 'P0001', message = 'HAIKO_INVALID_CHALLENGE';
  end if;

  if p_raw_answer is null or pg_catalog.btrim(p_raw_answer) = '' then
    raise exception using errcode = 'P0001', message = 'HAIKO_INVALID_ANSWER';
  end if;

  if p_idempotency_key is null then
    raise exception using errcode = 'P0001', message = 'HAIKO_INVALID_IDEMPOTENCY_KEY';
  end if;

  select *
  into v_challenge
  from haiko_private.challenges
  where id = p_challenge_id;

  if not found then
    raise exception using errcode = 'P0001', message = 'HAIKO_CHALLENGE_NOT_FOUND';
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
      raise exception using errcode = 'P0001', message = 'HAIKO_IDEMPOTENCY_CONFLICT';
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
    haiko_private.answer_is_correct(
      v_challenge.kind,
      p_raw_answer,
      v_challenge.expected_answer,
      v_challenge.accepted_forms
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
