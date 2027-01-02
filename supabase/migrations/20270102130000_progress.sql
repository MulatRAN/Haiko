create index if not exists attempts_user_challenge_idx
  on haiko_private.attempts (user_id, challenge_id);

create or replace function haiko_private.catalogue()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $sql$
  with challenge_progress as (
    select
      c.id,
      c.lesson_id,
      c.position,
      exists (
        select 1
        from haiko_private.attempts a
        where a.user_id = auth.uid()
          and a.challenge_id = c.id
      ) as completed
    from haiko_private.challenges c
    where c.status = 'Validé'
  ),
  lesson_progress as (
    select
      l.id,
      l.notion_id,
      count(cp.id)::integer as total_challenges,
      count(cp.id) filter (where cp.completed)::integer as completed_challenges,
      (array_agg(cp.id order by cp.position) filter (where not cp.completed))[1] as next_challenge_id
    from haiko_private.lessons l
    left join challenge_progress cp on cp.lesson_id = l.id
    where l.status = 'Validé'
    group by l.id, l.notion_id
  ),
  notion_progress as (
    select
      n.id,
      count(lp.id)::integer as total_lessons,
      coalesce(sum(lp.total_challenges), 0)::integer as total_challenges,
      coalesce(sum(lp.completed_challenges), 0)::integer as completed_challenges,
      null::text as next_challenge_id
    from haiko_private.notions n
    left join lesson_progress lp on lp.notion_id = n.id
    group by n.id
  )
  select jsonb_build_object(
    'branches', (
      select jsonb_agg(jsonb_build_object('id', b.id, 'name', b.name) order by b.id)
      from haiko_private.branches b
      where exists (
        select 1
        from haiko_private.notions n
        join haiko_private.lessons l on l.notion_id = n.id
        join haiko_private.challenges c on c.lesson_id = l.id
        where n.branch_id = b.id
          and n.name is not null
          and l.status = 'Validé'
          and c.status = 'Validé'
      )
    ),
    'notions', (
      select jsonb_agg(jsonb_build_object(
        'id', n.id,
        'branch_id', n.branch_id,
        'name', n.name,
        'progress', jsonb_build_object(
          'completed_challenges', np.completed_challenges,
          'total_challenges', np.total_challenges,
          'progress_percent', case
            when np.total_challenges = 0 then 0
            else round(np.completed_challenges * 100.0 / np.total_challenges)::integer
          end,
          'status', case
            when np.completed_challenges = 0 then 'À commencer'
            when np.completed_challenges = np.total_challenges then 'Terminée'
            else 'En cours'
          end,
          'next_challenge_id', (
            select cp.id
            from challenge_progress cp
            join haiko_private.lessons next_l on next_l.id = cp.lesson_id
            where next_l.notion_id = n.id
              and not cp.completed
            order by next_l.position, cp.position
            limit 1
          )
        )
      ) order by n.branch_id, n.id)
      from haiko_private.notions n
      join notion_progress np on np.id = n.id
      where exists (
        select 1
        from haiko_private.lessons l
        join haiko_private.challenges c on c.lesson_id = l.id
        where l.notion_id = n.id
          and l.status = 'Validé'
          and c.status = 'Validé'
      )
    ),
    'lessons', (
      select jsonb_agg(jsonb_build_object(
        'id', l.id,
        'notion_id', l.notion_id,
        'position', l.position,
        'difficulty', l.difficulty,
        'title', l.title,
        'reminder', l.reminder,
        'guidance', l.guidance,
        'progress', jsonb_build_object(
          'completed_challenges', lp.completed_challenges,
          'total_challenges', lp.total_challenges,
          'progress_percent', case
            when lp.total_challenges = 0 then 0
            else round(lp.completed_challenges * 100.0 / lp.total_challenges)::integer
          end,
          'status', case
            when lp.completed_challenges = 0 then 'À commencer'
            when lp.completed_challenges = lp.total_challenges then 'Terminée'
            else 'En cours'
          end,
          'next_challenge_id', lp.next_challenge_id
        )
      ) order by l.notion_id, l.position)
      from haiko_private.lessons l
      join lesson_progress lp on lp.id = l.id
      where l.status = 'Validé'
    ),
    'challenges', (
      select jsonb_agg(jsonb_build_object(
        'id', c.id,
        'lesson_id', c.lesson_id,
        'position', c.position,
        'kind', c.kind,
        'completed', cp.completed
      ) order by c.lesson_id, c.position)
      from haiko_private.challenges c
      join challenge_progress cp on cp.id = c.id
    )
  )
  where auth.uid() is not null
$sql$;
