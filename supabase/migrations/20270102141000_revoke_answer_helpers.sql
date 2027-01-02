revoke all on function haiko_private.answer_numeric(text)
  from public, anon, authenticated, service_role;

revoke all on function haiko_private.answer_is_correct(
  text,
  text,
  text,
  haiko_private.nonblank[]
)
  from public, anon, authenticated, service_role;
