-- Empreinte des données et versions de lignes. Ne retourne aucune réponse pédagogique.
with rows as (
  select 'b' as entity, id::text as id, xmin::text as version, to_jsonb(b) as data from haiko_private.branches b
  union all select 'n', id, xmin::text, to_jsonb(n) from haiko_private.notions n
  union all select 'l', id, xmin::text, to_jsonb(l) from haiko_private.lessons l
  union all select 'c', id, xmin::text, to_jsonb(c) from haiko_private.challenges c
  union all select 'i', xlsx_sha256, xmin::text, to_jsonb(i) from haiko_private.pilot_imports i
)
select encode(sha256(convert_to(jsonb_agg(to_jsonb(r) order by entity,id)::text,'UTF8')),'hex') as state_sha256,
       count(*) as total_with_registry,
       count(distinct version) as transaction_count,
       (select count(*) from haiko_private.notions n join haiko_private.branches b on b.id=n.branch_id) as linked_notions,
       (select count(*) from haiko_private.lessons l join haiko_private.notions n on n.id=l.notion_id) as linked_lessons,
       (select count(*) from haiko_private.challenges c join haiko_private.lessons l on l.id=c.lesson_id) as linked_challenges,
       count(*) filter (where data->>'kind'='Choix multiple') as qcm,
       count(*) filter (where data->>'kind'='Texte') as free_text,
       count(*) filter (where data->>'status'='Validé') as validated,
       (select count(*) from haiko_private.pilot_imports) as imports,
       (select max(xlsx_sha256) from haiko_private.pilot_imports) as xlsx_sha256
from rows r;
