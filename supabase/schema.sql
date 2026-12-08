-- Run in Supabase SQL editor
create table if not exists gifts(
  id text primary key default substr(replace(gen_random_uuid()::text,'-',''),1,10),
  edit_token uuid not null default gen_random_uuid(),
  theme_id text not null,
  data jsonb not null,
  status text not null default 'published' check (status in ('draft','published')),
  expires_at timestamptz,
  created_at timestamptz default now(), updated_at timestamptz default now(),
  constraint size_ok check (pg_column_size(data) < 200000)
);
alter table gifts enable row level security; -- no policies: tables are not directly readable/writable
create or replace function create_gift(p_theme text,p_data jsonb) returns json
language plpgsql security definer set search_path=public as $$
declare r gifts;
begin
  if coalesce(p_data->>'recipient','')='' then raise exception 'recipient required'; end if;
  insert into gifts(theme_id,data) values(left(p_theme,40),p_data) returning * into r;
  return json_build_object('id',r.id,'edit_token',r.edit_token);
end $$;
create or replace function get_gift(p_id text) returns json
language sql security definer set search_path=public as $$
  select json_build_object('theme_id',theme_id,'data',data) from gifts
  where id=p_id and status='published' and (expires_at is null or expires_at>now()) $$;
create or replace function update_gift(p_id text,p_token uuid,p_theme text,p_data jsonb) returns boolean
language plpgsql security definer set search_path=public as $$
begin update gifts set theme_id=p_theme,data=p_data,updated_at=now() where id=p_id and edit_token=p_token;
return found; end $$;
grant execute on function create_gift,get_gift,update_gift to anon;
