begin;

create extension if not exists pgtap with schema extensions;
set search_path = extensions, public, haiko_private;

select plan(11);

insert into haiko_private.branches (id, name)
values ('test-branch', 'Test branch');

insert into haiko_private.notions (id, branch_id, name)
values ('test-notion', 'test-branch', 'Test notion');

insert into haiko_private.lessons (
  id,
  notion_id,
  position,
  difficulty,
  title,
  reminder,
  guidance,
  status
)
values (
  'test-lesson',
  'test-notion',
  1,
  'Facile',
  'Test lesson',
  'Test reminder',
  'Test guidance',
  'Validé'
);

insert into haiko_private.challenges (
  id,
  lesson_id,
  position,
  kind,
  question,
  choice_a,
  choice_b,
  choice_c,
  expected_answer,
  explanation,
  status
)
values (
  'test-challenge',
  'test-lesson',
  1,
  'Choix multiple',
  'Test question',
  'Choice A',
  'Choice B',
  'Choice C',
  'A',
  'Test explanation',
  'Validé'
);

insert into haiko_private.challenges (
  id,
  lesson_id,
  position,
  kind,
  question,
  expected_answer,
  explanation,
  accepted_forms,
  rejected_forms,
  status
)
values
  (
    'test-number-challenge',
    'test-lesson',
    2,
    'Texte',
    'Number question',
    '0.5',
    'Number explanation',
    array['1/2']::haiko_private.nonblank[],
    array['1/3']::haiko_private.nonblank[],
    'Validé'
  ),
  (
    'test-text-challenge',
    'test-lesson',
    3,
    'Texte',
    'Text question',
    'bonjour',
    'Text explanation',
    array['salut']::haiko_private.nonblank[],
    array['au revoir']::haiko_private.nonblank[],
    'Validé'
  );

set local role authenticated;
set local "request.jwt.claim.sub" = '11111111-1111-1111-1111-111111111111';

select is(
  (public.haiko_submit_answer(
    'test-challenge',
    'A',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'
  ) ->> 'attempt_number')::bigint,
  1::bigint,
  'the first submission creates attempt number 1'
);

select is(
  public.haiko_submit_answer(
    'test-challenge',
    'A',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'
  ),
  public.haiko_submit_answer(
    'test-challenge',
    'A',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'
  ),
  'the same idempotency key returns the same result'
);

select throws_ok(
  $$select public.haiko_submit_answer(
    'test-challenge',
    'B',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'
  )$$,
  'P0001',
  'HAIKO_IDEMPOTENCY_CONFLICT',
  'a reused key with another answer is rejected'
);

select is(
  (public.haiko_submit_answer(
    'test-challenge',
    'B',
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'
  ) ->> 'attempt_number')::bigint,
  2::bigint,
  'a new idempotency key creates attempt number 2'
);

select is(
  (public.haiko_submit_answer(
    'test-challenge',
    'B',
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'
  ) ->> 'is_correct')::boolean,
  false,
  'the server records the result of a wrong answer'
);

reset role;

select is(
  (
    select count(*)
    from haiko_private.attempts
    where user_id = '11111111-1111-1111-1111-111111111111'
  ),
  2::bigint,
  'two submissions create exactly two attempts'
);

select is(
  (
    select count(distinct idempotency_key)
    from haiko_private.attempts
    where user_id = '11111111-1111-1111-1111-111111111111'
  ),
  2::bigint,
  'each idempotency key is stored once'
);

select is(
  (
    select count(*)
    from haiko_private.attempts
    where user_id = '11111111-1111-1111-1111-111111111111'
      and challenge_id = 'test-challenge'
      and attempt_number = 1
  ),
  1::bigint,
  'the attempt number is unique per user and challenge'
);

set local "request.jwt.claim.sub" = '22222222-2222-2222-2222-222222222222';

select is(
  (public.haiko_submit_answer(
    'test-number-challenge',
    '1/2',
    'cccccccc-cccc-cccc-cccc-cccccccccccc'
  ) ->> 'is_correct')::boolean,
  true,
  'equivalent numeric fractions and accepted forms are correct'
);

select is(
  (public.haiko_submit_answer(
    'test-text-challenge',
    '  SALUT  ',
    'dddddddd-dddd-dddd-dddd-dddddddddddd'
  ) ->> 'is_correct')::boolean,
  true,
  'accepted text forms are normalized like the client'
);

select is(
  (public.haiko_submit_answer(
    'test-number-challenge',
    '1/3',
    'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee'
  ) ->> 'is_correct')::boolean,
  false,
  'rejected numeric values remain incorrect'
);

select * from finish();

rollback;
