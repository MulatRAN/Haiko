begin;

create extension if not exists pgtap with schema extensions;
set search_path = extensions, public, haiko_private;

select plan(10);

insert into haiko_private.branches (id, name)
values ('progress-branch', 'Progress branch');

insert into haiko_private.notions (id, branch_id, name)
values ('progress-notion', 'progress-branch', 'Progress notion');

insert into haiko_private.lessons (
  id, notion_id, position, difficulty, title, reminder, guidance, status
)
values
  ('progress-lesson-a', 'progress-notion', 1, 'Facile', 'Lesson A', 'Reminder', 'Guidance', 'Validé'),
  ('progress-lesson-b', 'progress-notion', 2, 'Facile', 'Lesson B', 'Reminder', 'Guidance', 'Validé');

insert into haiko_private.challenges (
  id, lesson_id, position, kind, question, choice_a, choice_b, choice_c,
  expected_answer, explanation, status
)
values
  ('progress-challenge-a1', 'progress-lesson-a', 1, 'Choix multiple', 'Question A1', 'A', 'B', 'C', 'A', 'Explanation', 'Validé'),
  ('progress-challenge-a2', 'progress-lesson-a', 2, 'Choix multiple', 'Question A2', 'A', 'B', 'C', 'A', 'Explanation', 'Validé'),
  ('progress-challenge-b1', 'progress-lesson-b', 1, 'Choix multiple', 'Question B1', 'A', 'B', 'C', 'A', 'Explanation', 'Validé');

set local role authenticated;
set local "request.jwt.claim.sub" = '22222222-2222-2222-2222-222222222222';

select is(
  (public.haiko_catalogue() -> 'notions' -> 0 -> 'progress' ->> 'completed_challenges')::integer,
  0,
  'a new user has no completed challenges'
);

select is(
  public.haiko_submit_answer(
    'progress-challenge-a1', 'B', 'cccccccc-cccc-cccc-cccc-cccccccccccc'
  ) ->> 'is_correct',
  'false',
  'a wrong confirmed answer is stored'
);

select is(
  (public.haiko_catalogue() -> 'notions' -> 0 -> 'progress' ->> 'completed_challenges')::integer,
  1,
  'a wrong confirmed answer counts as completed'
);

select is(
  (public.haiko_catalogue() -> 'notions' -> 0 -> 'progress' ->> 'progress_percent')::integer,
  33,
  'notion progress is rounded from completed challenges'
);

select is(
  public.haiko_catalogue() -> 'notions' -> 0 -> 'progress' ->> 'next_challenge_id',
  'progress-challenge-a2',
  'the next challenge skips completed challenges'
);

select is(
  public.haiko_submit_answer(
    'progress-challenge-a1', 'A', 'dddddddd-dddd-dddd-dddd-dddddddddddd'
  ) ->> 'attempt_number',
  '2',
  'a retry creates a second attempt'
);

select is(
  (public.haiko_catalogue() -> 'notions' -> 0 -> 'progress' ->> 'completed_challenges')::integer,
  1,
  'a retry does not double progression'
);

set local "request.jwt.claim.sub" = '33333333-3333-3333-3333-333333333333';

select is(
  (public.haiko_catalogue() -> 'notions' -> 0 -> 'progress' ->> 'completed_challenges')::integer,
  0,
  'progress is isolated by user'
);

select is(
  public.haiko_catalogue() -> 'lessons' -> 0 -> 'progress' ->> 'next_challenge_id',
  'progress-challenge-a1',
  'a second user sees the first challenge as next'
);

reset role;

select throws_ok(
  $$select public.haiko_catalogue()$$,
  '42501',
  null,
  'anonymous catalogue access is rejected'
);

select * from finish();

rollback;
