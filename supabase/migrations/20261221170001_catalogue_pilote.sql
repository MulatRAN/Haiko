-- Proposition pour une cible sans catalogue. Ne pas appliquer avant comparaison et accord.
-- Le référentiel et le lot seront fournis ensemble lors de la publication.
create schema haiko_private;
revoke all on schema haiko_private from public, anon, authenticated, service_role;

create domain haiko_private.nonblank as text
  check (value ~ '[^[:space:]]');

create table haiko_private.branches (
  id haiko_private.nonblank primary key,
  name haiko_private.nonblank not null unique
);

create table haiko_private.notions (
  id haiko_private.nonblank primary key,
  branch_id haiko_private.nonblank not null references haiko_private.branches(id),
  name haiko_private.nonblank not null unique
);

create table haiko_private.lessons (
  id haiko_private.nonblank primary key,
  notion_id haiko_private.nonblank not null references haiko_private.notions(id),
  position smallint not null check (position between 1 and 5),
  difficulty text not null check (difficulty in ('Facile', 'Intermédiaire', 'Avancée')),
  title haiko_private.nonblank not null,
  reminder haiko_private.nonblank not null,
  guidance haiko_private.nonblank not null,
  status text not null check (status = 'Validé'),
  unique (notion_id, position) deferrable initially immediate
);

create table haiko_private.challenges (
  id haiko_private.nonblank primary key,
  lesson_id haiko_private.nonblank not null references haiko_private.lessons(id),
  position smallint not null check (position between 1 and 5),
  kind text not null check (kind in ('Choix multiple', 'Texte')),
  question haiko_private.nonblank not null,
  choice_a haiko_private.nonblank,
  choice_b haiko_private.nonblank,
  choice_c haiko_private.nonblank,
  expected_answer haiko_private.nonblank not null,
  explanation haiko_private.nonblank not null,
  accepted_forms haiko_private.nonblank[],
  rejected_forms haiko_private.nonblank[],
  unit haiko_private.nonblank,
  precision_rule haiko_private.nonblank,
  status text not null check (status = 'Validé'),
  unique (lesson_id, position) deferrable initially immediate,
  constraint challenge_format check (
    (kind = 'Choix multiple'
      and choice_a is not null and choice_b is not null and choice_c is not null
      and btrim(choice_a) <> btrim(choice_b) and btrim(choice_a) <> btrim(choice_c)
      and btrim(choice_b) <> btrim(choice_c)
      and expected_answer in ('A', 'B', 'C')
      and accepted_forms is null and rejected_forms is null)
    or
    (kind = 'Texte'
      and choice_a is null and choice_b is null and choice_c is null
      and accepted_forms is not null and rejected_forms is not null
      and cardinality(accepted_forms) > 0 and cardinality(rejected_forms) > 0
      and array_ndims(accepted_forms) = 1 and array_ndims(rejected_forms) = 1
      and array_position(accepted_forms, null) is null
      and array_position(rejected_forms, null) is null
      and not (accepted_forms && rejected_forms))
  )
);

-- Une ligne par publication réussie, insérée dans la transaction du lot.
create table haiko_private.pilot_imports (
  xlsx_sha256 text primary key check (xlsx_sha256 ~ '^[0-9a-f]{64}$'),
  captured_at timestamptz not null,
  source_path haiko_private.nonblank not null,
  payload_sha256 text not null check (payload_sha256 ~ '^[0-9a-f]{64}$'),
  published_at timestamptz not null default now()
);

alter table haiko_private.branches enable row level security;
alter table haiko_private.notions enable row level security;
alter table haiko_private.lessons enable row level security;
alter table haiko_private.challenges enable row level security;
alter table haiko_private.pilot_imports enable row level security;

revoke all on all tables in schema haiko_private from public, anon, authenticated, service_role;
