create schema if not exists league;

create table if not exists league.players (
  id uuid primary key,
  name text,
  ball text not null default 'silk',
  best integer not null default 0,
  best_at timestamptz,
  hidden boolean not null default false,
  joined timestamptz not null default now()
);

create unique index if not exists players_name on league.players (lower(name));
create index if not exists players_best on league.players (best desc, best_at) where name is not null and not hidden;

create table if not exists league.days (
  day date not null,
  player uuid not null references league.players on delete cascade,
  score integer not null,
  at timestamptz not null default now(),
  primary key (day, player)
);

create index if not exists days_score on league.days (day, score desc, at);

create table if not exists league.runs (
  id uuid primary key,
  player uuid not null references league.players on delete cascade,
  began timestamptz not null default now(),
  score integer
);

create index if not exists runs_player on league.runs (player, began desc);
create index if not exists runs_began on league.runs (began);

create table if not exists league.gates (
  key text not null,
  slot timestamptz not null,
  hits integer not null default 1,
  primary key (key, slot)
);

create table if not exists league.banned (word text primary key);

insert into league.banned (word) values
  ('nigger'), ('nigga'), ('faggot'), ('retard'), ('tranny'), ('kike'), ('chink'), ('rapist'),
  ('hitler'), ('nazi'), ('fuck'), ('cunt'), ('shit'), ('bitch'), ('whore'), ('pussy'),
  ('penis'), ('vagina'), ('porn'), ('pedo'), ('jizz'), ('dildo'), ('killyourself')
on conflict do nothing;

alter table league.players enable row level security;
alter table league.days enable row level security;
alter table league.runs enable row level security;
alter table league.gates enable row level security;
alter table league.banned enable row level security;

revoke all on schema league from public;
revoke all on all tables in schema league from public;

create or replace function league.today() returns date
language sql stable set search_path = '' as $$
  select (now() at time zone 'utc')::date
$$;

create or replace function league.busy(p_kind text, p_most integer) returns boolean
language plpgsql set search_path = '' as $$
declare
  sent jsonb := nullif(current_setting('request.headers', true), '')::jsonb;
  seen text := coalesce(sent ->> 'cf-connecting-ip', sent ->> 'x-forwarded-for', 'none');
  hour timestamptz := date_trunc('hour', now());
  n integer;
begin
  insert into league.gates as g (key, slot)
  values (p_kind || ':' || md5(split_part(seen, ',', 1) || hour::text), hour)
  on conflict (key, slot) do update set hits = g.hits + 1
  returning hits into n;
  return n > p_most;
end
$$;

create or replace function league.standing(p_player uuid) returns jsonb
language sql stable set search_path = '' as $$
  select jsonb_build_object(
    'name', p.name,
    'best', p.best,
    'today', coalesce(d.score, 0),
    'rank', case when p.best > 0 then 1 + (
      select count(*) from league.players o
      where o.name is not null and not o.hidden and o.id <> p.id
        and (o.best, p.best_at) > (p.best, o.best_at)
    ) end,
    'rank_today', case when d.score > 0 then 1 + (
      select count(*) from league.days o join league.players q on q.id = o.player
      where o.day = d.day and q.name is not null and not q.hidden and q.id <> p.id
        and (o.score, d.at) > (d.score, o.at)
    ) end
  )
  from league.players p
  left join league.days d on d.player = p.id and d.day = league.today()
  where p.id = p_player
$$;

create or replace function public.begin_run(p_player uuid, p_run uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if p_player is null or p_run is null or league.busy('run', 1200) then
    return;
  end if;
  if not exists (select 1 from league.players where id = p_player) then
    if league.busy('player', 60) then
      return;
    end if;
    insert into league.players (id) values (p_player) on conflict do nothing;
  end if;
  if exists (
    select 1 from league.runs where player = p_player and began > now() - interval '1 second'
  ) then
    return;
  end if;
  insert into league.runs (id, player) values (p_run, p_player) on conflict do nothing;
  delete from league.runs where player = p_player and id in (
    select id from league.runs where player = p_player order by began desc offset 20
  );
  if random() < 0.02 then
    delete from league.runs where began < now() - interval '3 days';
    delete from league.gates where slot < now() - interval '2 hours';
    delete from league.days where day < league.today() - 7;
    delete from league.players where name is null and joined < now() - interval '60 days';
  end if;
end
$$;

create or replace function public.end_run(p_player uuid, p_run uuid, p_score integer, p_ball text)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  r league.runs;
begin
  select * into r from league.runs where id = p_run and player = p_player for update;
  if r.id is null then
    return jsonb_build_object('refused', 'unknown run');
  end if;
  if r.score is null then
    if p_score is null or p_score < 1 or p_score > 200000
      or p_score > 400 + 160 * extract(epoch from now() - r.began) then
      return jsonb_build_object('refused', 'impossible score');
    end if;
    update league.runs set score = p_score where id = r.id;
    update league.players set
      ball = coalesce(substring(p_ball from '^[a-z0-9_-]{1,24}$'), ball),
      best_at = case when p_score > best then now() else best_at end,
      best = greatest(best, p_score)
    where id = p_player;
    insert into league.days as d (day, player, score) values (league.today(), p_player, p_score)
    on conflict (day, player) do update set score = excluded.score, at = now()
      where excluded.score > d.score;
  end if;
  return league.standing(p_player);
end
$$;

create or replace function public.set_name(p_player uuid, p_name text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  n text := regexp_replace(btrim(coalesce(p_name, '')), '\s+', ' ', 'g');
  plain text := regexp_replace(translate(lower(n), '0134578$@!', 'oieastbsai'), '[^[:alpha:]]', '', 'g');
begin
  if n !~ '^[[:alnum:]][[:alnum:] _.-]{1,13}$' then
    return jsonb_build_object('refused', 'letters');
  end if;
  if exists (select 1 from league.banned where strpos(plain, word) > 0) then
    return jsonb_build_object('refused', 'word');
  end if;
  if league.busy('name', 60) then
    return jsonb_build_object('refused', 'busy');
  end if;
  insert into league.players (id, name) values (p_player, n)
  on conflict (id) do update set name = excluded.name;
  return league.standing(p_player);
exception when unique_violation then
  return jsonb_build_object('refused', 'taken');
end
$$;

create or replace function public.top_scores(p_player uuid, p_today boolean) returns jsonb
language sql stable security definer set search_path = '' as $$
  with list as (
    select p.id, p.name, p.ball, p.best as score, p.best_at as at
    from league.players p
    where not p_today and p.name is not null and not p.hidden and p.best > 0
    union all
    select p.id, p.name, p.ball, d.score, d.at
    from league.days d join league.players p on p.id = d.player
    where p_today and d.day = league.today() and p.name is not null and not p.hidden
  ), top as (
    select row_number() over (order by score desc, at) as rank, * from list
    order by score desc, at limit 30
  )
  select jsonb_build_object(
    'rows', coalesce((
      select jsonb_agg(jsonb_build_object(
        'rank', rank, 'name', name, 'ball', ball, 'score', score, 'me', id = p_player
      ) order by rank) from top
    ), '[]'::jsonb),
    'players', (select count(*) from list),
    'me', league.standing(p_player)
  )
$$;

revoke all on all tables in schema league from public, anon, authenticated;
revoke all on all functions in schema league from public, anon, authenticated;
revoke all on function public.begin_run(uuid, uuid) from public, anon, authenticated;
revoke all on function public.end_run(uuid, uuid, integer, text) from public, anon, authenticated;
revoke all on function public.set_name(uuid, text) from public, anon, authenticated;
revoke all on function public.top_scores(uuid, boolean) from public, anon, authenticated;

grant usage on schema public to anon;
grant execute on function public.begin_run(uuid, uuid) to anon;
grant execute on function public.end_run(uuid, uuid, integer, text) to anon;
grant execute on function public.set_name(uuid, text) to anon;
grant execute on function public.top_scores(uuid, boolean) to anon;
