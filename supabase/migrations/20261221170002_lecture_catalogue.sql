-- Proposition complémentaire. Le schéma haiko_private doit rester hors des schémas exposés.
-- Les deux fonctions privées sont détenues par le propriétaire des tables.
create function haiko_private.catalogue()
returns jsonb
language sql stable security definer set search_path = ''
as $sql$
  select jsonb_build_object(
    'branches', (
      select jsonb_agg(jsonb_build_object('id', b.id, 'name', b.name) order by b.id)
      from haiko_private.branches b
      where exists (
        select 1 from haiko_private.notions n
        join haiko_private.lessons l on l.notion_id = n.id
        join haiko_private.challenges c on c.lesson_id = l.id
        where n.branch_id = b.id
      )
    ),
    'notions', (
      select jsonb_agg(jsonb_build_object('id', n.id, 'branch_id', n.branch_id, 'name', n.name)
                       order by n.branch_id, n.id)
      from haiko_private.notions n
      where exists (
        select 1 from haiko_private.lessons l
        join haiko_private.challenges c on c.lesson_id = l.id
        where l.notion_id = n.id
      )
    ),
    'lessons', (
      select jsonb_agg(jsonb_build_object(
        'id', l.id, 'notion_id', l.notion_id, 'position', l.position,
        'difficulty', l.difficulty, 'title', l.title, 'reminder', l.reminder, 'guidance', l.guidance
      ) order by l.notion_id, l.position)
      from haiko_private.lessons l
      where exists (select 1 from haiko_private.challenges c where c.lesson_id = l.id)
    ),
    'challenges', (
      select jsonb_agg(jsonb_build_object(
        'id', c.id, 'lesson_id', c.lesson_id, 'position', c.position, 'kind', c.kind
      ) order by c.lesson_id, c.position)
      from haiko_private.challenges c
    )
  ) where auth.uid() is not null
$sql$;

create function haiko_private.challenge(p_id text)
returns jsonb
language sql stable security definer set search_path = ''
as $sql$
  select jsonb_build_object(
    'id', c.id, 'lesson_id', c.lesson_id, 'position', c.position, 'kind', c.kind,
    'question', c.question, 'choice_a', c.choice_a, 'choice_b', c.choice_b, 'choice_c', c.choice_c,
    'expected_answer', c.expected_answer, 'accepted_forms', c.accepted_forms,
    'explanation', c.explanation, 'unit', c.unit, 'precision_rule', c.precision_rule
  )
  from haiko_private.challenges c
  where c.id = p_id and auth.uid() is not null
$sql$;

create function public.haiko_catalogue()
returns jsonb
language sql stable security invoker set search_path = ''
as $sql$ select haiko_private.catalogue() $sql$;

create function public.haiko_challenge(p_id text)
returns jsonb
language sql stable security invoker set search_path = ''
as $sql$ select haiko_private.challenge(p_id) $sql$;

revoke all on function haiko_private.catalogue(), haiko_private.challenge(text),
  public.haiko_catalogue(), public.haiko_challenge(text)
  from public, anon, authenticated, service_role;

grant usage on schema haiko_private to authenticated;
grant execute on function haiko_private.catalogue(), haiko_private.challenge(text),
  public.haiko_catalogue(), public.haiko_challenge(text)
  to authenticated;
