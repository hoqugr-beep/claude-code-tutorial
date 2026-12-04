-- Quinn's Comeback: Supabase database schema (migration "comeback_schema", applied 2026-12-01)
-- Tables are locked (RLS on, no policies, no grants). All access goes through the
-- SECURITY DEFINER functions below, each of which checks a private key (kid or parent).

create table public.app_keys(role text primary key check (role in ('kid','parent')), key_hash text not null unique);
create table public.settings(id int primary key default 1 check (id=1), name text, surgery_date date, birthday date, sport text, start_date date, end_date date);
create table public.milestones(
  id text primary key, sort int not null, phase int not null, title text not null, descr text, typical text, target_date date,
  kind text not null default 'claim' check (kind in ('claim','date','finale')),
  status text not null default 'open' check (status in ('open','claimed','approved')),
  claimed_at timestamptz, approved_at timestamptz, reward text, seen boolean not null default false, stars int not null default 10 check (stars between 0 and 100),
  paid_at timestamptz, paid_seen boolean not null default false);
create table public.entries(id bigint generated always as identity primary key, at timestamptz not null default now(), day date not null,
  who text not null check (who in ('kid','parent')), pt boolean not null default false, bend int check (bend between 0 and 160),
  pain int check (pain between 0 and 10), swell text check (swell in ('none','a little','a lot')), body text check (char_length(body)<=2000));
create table public.shop(id bigint generated always as identity primary key, text text not null check (char_length(text) between 1 and 80),
  cost int not null check (cost between 1 and 500), claimed boolean not null default false, claimed_at timestamptz, added_at timestamptz not null default now());

alter table public.app_keys enable row level security;
alter table public.settings enable row level security;
alter table public.milestones enable row level security;
alter table public.entries enable row level security;
alter table public.shop enable row level security;
revoke all on public.app_keys, public.settings, public.milestones, public.entries, public.shop from anon, authenticated;

create function public._role(k text) returns text language sql stable security definer set search_path = public as $$
  select role from app_keys where key_hash = encode(sha256(convert_to(coalesce(k,''),'UTF8')),'hex')
$$;
create function public._today() returns date language sql stable set search_path = public as $$
  select (now() at time zone 'America/New_York')::date
$$;
create function public._unlocked(m public.milestones) returns boolean language sql stable set search_path = public as $$
  select m.status = 'approved' or (m.kind = 'date' and m.target_date <= _today())
$$;
create function public._stars() returns int language sql stable security definer set search_path = public as $$
  select (select count(distinct day) from entries where pt)::int
       + coalesce((select sum(m.stars) from milestones m where _unlocked(m)),0)::int
       - coalesce((select sum(cost) from shop where claimed),0)::int
$$;
create function public._need(k text, want text default null) returns text language plpgsql stable security definer set search_path = public as $$
declare r text := _role(k);
begin
  if r is null then raise exception 'bad key' using errcode = '28000'; end if;
  if want is not null and r <> want then raise exception 'not allowed' using errcode = '42501'; end if;
  return r;
end $$;

create function public.get_state(k text) returns json language plpgsql stable security definer set search_path = public as $$
declare r text := _need(k);
begin
  return json_build_object(
    'role', r, 'today', _today(), 'stars', _stars(),
    'settings', (select row_to_json(s) from settings s where id = 1),
    'milestones', coalesce((select json_agg(json_build_object(
        'id', m.id, 'sort', m.sort, 'phase', m.phase, 'title', m.title, 'descr', m.descr, 'typical', m.typical,
        'target_date', m.target_date, 'kind', m.kind,
        'status', case when _unlocked(m) then 'approved' else m.status end,
        'claimed_at', m.claimed_at,
        'approved_at', coalesce(m.approved_at, case when _unlocked(m) then m.target_date::timestamptz end),
        'seen', m.seen, 'stars', m.stars,
        'has_reward', coalesce(m.reward,'') <> '',
        'reward', case when r = 'parent' or _unlocked(m) then m.reward end,
        'paid_at', m.paid_at, 'paid_seen', m.paid_seen) order by m.sort) from milestones m), '[]'::json),
    'entries', coalesce((select json_agg(e) from (select * from entries order by at desc limit 400) e), '[]'::json),
    'shop', coalesce((select json_agg(s order by s.claimed, s.cost) from shop s), '[]'::json));
end $$;

create function public.post_entry(k text, p_day date, p_pt boolean, p_bend int, p_pain int, p_swell text, p_body text) returns void
language plpgsql security definer set search_path = public as $$
declare r text := _need(k);
begin
  insert into entries(day, who, pt, bend, pain, swell, body)
  values (p_day, r, coalesce(p_pt,false), p_bend, p_pain, nullif(p_swell,''), nullif(trim(p_body),''));
end $$;
create function public.delete_entry(k text, p_id bigint) returns void language plpgsql security definer set search_path = public as $$
begin perform _need(k); delete from entries where id = p_id; end $$;

create function public.claim_milestone(k text, p_id text) returns void language plpgsql security definer set search_path = public as $$
declare r text := _need(k);
begin
  if r = 'parent' then
    update milestones set status = 'approved', claimed_at = coalesce(claimed_at, now()), approved_at = now(), seen = false
     where id = p_id and kind <> 'date' and status <> 'approved';
  else
    update milestones set status = 'claimed', claimed_at = now() where id = p_id and kind <> 'date' and status = 'open';
  end if;
end $$;
create function public.unclaim_milestone(k text, p_id text) returns void language plpgsql security definer set search_path = public as $$
begin perform _need(k); update milestones set status = 'open', claimed_at = null where id = p_id and status = 'claimed'; end $$;
create function public.approve_milestone(k text, p_id text) returns void language plpgsql security definer set search_path = public as $$
begin perform _need(k,'parent');
  update milestones set status = 'approved', approved_at = now(), seen = false where id = p_id and kind <> 'date'; end $$;
create function public.reopen_milestone(k text, p_id text) returns void language plpgsql security definer set search_path = public as $$
begin perform _need(k,'parent');
  update milestones set status = 'open', claimed_at = null, approved_at = null, seen = false where id = p_id; end $$;
create function public.mark_seen(k text, p_id text) returns void language plpgsql security definer set search_path = public as $$
begin if _need(k) = 'kid' then update milestones m set seen = true where id = p_id and _unlocked(m); end if; end $$;
create function public.set_reward(k text, p_id text, p_reward text) returns void language plpgsql security definer set search_path = public as $$
begin perform _need(k,'parent'); update milestones set reward = left(nullif(trim(p_reward),''),200) where id = p_id; end $$;
create function public.add_milestone(k text, p_title text, p_descr text, p_target date, p_kind text, p_stars int) returns void
language plpgsql security definer set search_path = public as $$
begin perform _need(k,'parent');
  insert into milestones(id, sort, phase, title, descr, typical, target_date, kind, stars)
  values ('c' || floor(extract(epoch from clock_timestamp())*1000)::bigint, coalesce((select max(sort) from milestones),0)+1, 4,
          left(trim(p_title),80), left(nullif(trim(p_descr),''),200), null, p_target,
          case when p_kind = 'date' then 'date' else 'claim' end, greatest(0,least(100,coalesce(p_stars,10))));
end $$;
create function public.delete_milestone(k text, p_id text) returns void language plpgsql security definer set search_path = public as $$
begin perform _need(k,'parent'); delete from milestones where id = p_id; end $$;
create function public.save_settings(k text, p_name text, p_surgery date, p_birthday date, p_sport text) returns void
language plpgsql security definer set search_path = public as $$
begin perform _need(k,'parent');
  update settings set name = left(trim(p_name),40), surgery_date = p_surgery, birthday = p_birthday, sport = left(trim(p_sport),60) where id = 1;
end $$;

create function public.shop_add(k text, p_text text, p_cost int) returns void language plpgsql security definer set search_path = public as $$
begin perform _need(k,'parent'); insert into shop(text, cost) values (left(trim(p_text),80), p_cost); end $$;
create function public.shop_claim(k text, p_id bigint) returns void language plpgsql security definer set search_path = public as $$
declare c int;
begin perform _need(k);
  select cost into c from shop where id = p_id and not claimed for update;
  if c is null then return; end if;
  if _stars() < c then raise exception 'not enough stars' using errcode = 'P0001'; end if;
  update shop set claimed = true, claimed_at = now() where id = p_id;
end $$;
create function public.shop_delete(k text, p_id bigint) returns void language plpgsql security definer set search_path = public as $$
begin perform _need(k,'parent'); delete from shop where id = p_id; end $$;

revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function public.get_state(text), public.post_entry(text,date,boolean,int,int,text,text), public.delete_entry(text,bigint),
  public.claim_milestone(text,text), public.unclaim_milestone(text,text), public.approve_milestone(text,text), public.reopen_milestone(text,text),
  public.mark_seen(text,text), public.set_reward(text,text,text), public.add_milestone(text,text,text,date,text,int), public.delete_milestone(text,text),
  public.save_settings(text,text,date,date,text), public.shop_add(text,text,int), public.shop_claim(text,bigint), public.shop_delete(text,bigint)
  to anon;
alter default privileges in schema public revoke execute on functions from public, anon, authenticated;

-- Migration "reward_paid" (2026-12-02): parent can mark an unlocked reward as paid; Quinn sees a one-time "Paid!" pop-up.
-- (paid_at / paid_seen columns are already in the create table above.)
-- (get_state above already includes paid_at / paid_seen.)
create function public.mark_paid(k text, p_id text) returns void language plpgsql security definer set search_path = public as $$
begin perform _need(k,'parent');
  update milestones m set paid_at = now(), paid_seen = false where id = p_id and _unlocked(m) and paid_at is null; end $$;
create function public.unmark_paid(k text, p_id text) returns void language plpgsql security definer set search_path = public as $$
begin perform _need(k,'parent'); update milestones set paid_at = null, paid_seen = false where id = p_id; end $$;
create function public.mark_paid_seen(k text, p_id text) returns void language plpgsql security definer set search_path = public as $$
begin if _need(k) = 'kid' then update milestones set paid_seen = true where id = p_id and paid_at is not null; end if; end $$;
revoke execute on function public.mark_paid(text,text), public.unmark_paid(text,text), public.mark_paid_seen(text,text) from public, authenticated;
grant execute on function public.mark_paid(text,text), public.unmark_paid(text,text), public.mark_paid_seen(text,text), public.get_state(text) to anon;
