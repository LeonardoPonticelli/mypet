create extension if not exists "pgcrypto";

create type public.pet_size as enum ('small', 'medium', 'large');
create type public.pet_sex as enum ('male', 'female');
create type public.media_kind as enum ('image', 'video');
create type public.post_media_kind as enum ('image', 'carousel', 'video');
create type public.swipe_direction as enum ('like', 'pass');
create type public.conversation_kind as enum ('match', 'direct');
create type public.message_request_status as enum ('pending', 'accepted', 'denied', 'blocked');
create type public.notification_type as enum (
  'follow',
  'post_like',
  'post_comment',
  'reel_like',
  'reel_comment',
  'match',
  'message',
  'message_request'
);
create type public.report_target_type as enum ('profile', 'pet', 'post', 'reel', 'message');
create type public.report_status as enum ('pending', 'reviewing', 'resolved', 'dismissed');

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, name)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'name', split_part(coalesce(new.email, ''), '@', 1), 'Novo usuario')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  name text not null,
  username text unique,
  avatar_url text,
  bio text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.pets (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  slug text not null unique,
  avatar_url text,
  breed text,
  color text,
  weight_kg numeric(5,2),
  age_months integer,
  size public.pet_size not null default 'medium',
  sex public.pet_sex not null,
  bio text,
  city text,
  state text,
  latitude numeric(9,6),
  longitude numeric(9,6),
  is_primary boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.pet_media (
  id uuid primary key default gen_random_uuid(),
  pet_id uuid not null references public.pets(id) on delete cascade,
  file_url text not null,
  storage_path text not null,
  media_kind public.media_kind not null default 'image',
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now())
);

create table public.follows (
  follower_user_id uuid not null references public.profiles(id) on delete cascade,
  followed_pet_id uuid not null references public.pets(id) on delete cascade,
  created_at timestamptz not null default timezone('utc', now()),
  primary key (follower_user_id, followed_pet_id)
);

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  pet_id uuid not null references public.pets(id) on delete cascade,
  caption text,
  media_kind public.post_media_kind not null default 'image',
  comments_enabled boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.post_media (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  file_url text not null,
  storage_path text not null,
  media_kind public.media_kind not null default 'image',
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now())
);

create table public.post_likes (
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default timezone('utc', now()),
  primary key (post_id, user_id)
);

create table public.post_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.stories (
  id uuid primary key default gen_random_uuid(),
  pet_id uuid not null references public.pets(id) on delete cascade,
  media_url text not null,
  storage_path text not null,
  media_kind public.media_kind not null default 'image',
  expires_at timestamptz not null default (timezone('utc', now()) + interval '24 hours'),
  created_at timestamptz not null default timezone('utc', now())
);

create table public.story_views (
  story_id uuid not null references public.stories(id) on delete cascade,
  viewer_user_id uuid not null references public.profiles(id) on delete cascade,
  viewed_at timestamptz not null default timezone('utc', now()),
  primary key (story_id, viewer_user_id)
);

create table public.reels (
  id uuid primary key default gen_random_uuid(),
  pet_id uuid not null references public.pets(id) on delete cascade,
  caption text,
  video_url text not null,
  thumbnail_url text,
  storage_path text not null,
  comments_enabled boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.reel_likes (
  reel_id uuid not null references public.reels(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default timezone('utc', now()),
  primary key (reel_id, user_id)
);

create table public.reel_comments (
  id uuid primary key default gen_random_uuid(),
  reel_id uuid not null references public.reels(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.pet_swipes (
  id uuid primary key default gen_random_uuid(),
  source_pet_id uuid not null references public.pets(id) on delete cascade,
  target_pet_id uuid not null references public.pets(id) on delete cascade,
  direction public.swipe_direction not null,
  created_by_user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default timezone('utc', now()),
  unique (source_pet_id, target_pet_id),
  check (source_pet_id <> target_pet_id)
);

create table public.pet_matches (
  id uuid primary key default gen_random_uuid(),
  pet_a_id uuid not null references public.pets(id) on delete cascade,
  pet_b_id uuid not null references public.pets(id) on delete cascade,
  created_at timestamptz not null default timezone('utc', now()),
  unique (pet_a_id, pet_b_id),
  check (pet_a_id <> pet_b_id)
);

create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  kind public.conversation_kind not null,
  match_id uuid unique references public.pet_matches(id) on delete set null,
  created_by_user_id uuid not null references public.profiles(id) on delete cascade,
  last_message_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.conversation_participants (
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  pet_id uuid references public.pets(id) on delete set null,
  joined_at timestamptz not null default timezone('utc', now()),
  last_read_at timestamptz,
  primary key (conversation_id, user_id)
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_user_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  media_url text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table public.message_requests (
  id uuid primary key default gen_random_uuid(),
  sender_user_id uuid not null references public.profiles(id) on delete cascade,
  recipient_user_id uuid not null references public.profiles(id) on delete cascade,
  sender_pet_id uuid references public.pets(id) on delete set null,
  recipient_pet_id uuid references public.pets(id) on delete set null,
  initial_message text not null,
  status public.message_request_status not null default 'pending',
  conversation_id uuid references public.conversations(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (sender_user_id, recipient_user_id, sender_pet_id, recipient_pet_id)
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  actor_user_id uuid references public.profiles(id) on delete set null,
  actor_pet_id uuid references public.pets(id) on delete set null,
  type public.notification_type not null,
  title text not null,
  body text,
  entity_id uuid,
  read_at timestamptz,
  created_at timestamptz not null default timezone('utc', now())
);

create table public.blocks (
  blocker_user_id uuid not null references public.profiles(id) on delete cascade,
  blocked_user_id uuid not null references public.profiles(id) on delete cascade,
  reason text,
  created_at timestamptz not null default timezone('utc', now()),
  primary key (blocker_user_id, blocked_user_id),
  check (blocker_user_id <> blocked_user_id)
);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_user_id uuid not null references public.profiles(id) on delete cascade,
  target_type public.report_target_type not null,
  target_id uuid not null,
  reason text not null,
  details text,
  status public.report_status not null default 'pending',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index idx_pets_owner_user_id on public.pets(owner_user_id);
create index idx_pets_location on public.pets(city, state);
create index idx_pet_media_pet_id on public.pet_media(pet_id, sort_order);
create index idx_follows_followed_pet_id on public.follows(followed_pet_id);
create index idx_posts_pet_id_created_at on public.posts(pet_id, created_at desc);
create index idx_post_media_post_id on public.post_media(post_id, sort_order);
create index idx_post_comments_post_id on public.post_comments(post_id, created_at desc);
create index idx_stories_pet_id_expires_at on public.stories(pet_id, expires_at desc);
create index idx_reels_pet_id_created_at on public.reels(pet_id, created_at desc);
create index idx_reel_comments_reel_id on public.reel_comments(reel_id, created_at desc);
create index idx_pet_swipes_source_pet_id on public.pet_swipes(source_pet_id, created_at desc);
create index idx_matches_pet_a on public.pet_matches(pet_a_id);
create index idx_matches_pet_b on public.pet_matches(pet_b_id);
create index idx_conversation_participants_user on public.conversation_participants(user_id);
create index idx_messages_conversation_id on public.messages(conversation_id, created_at desc);
create index idx_message_requests_recipient on public.message_requests(recipient_user_id, status, created_at desc);
create index idx_notifications_user on public.notifications(user_id, created_at desc);
create index idx_reports_status on public.reports(status, created_at desc);

create trigger set_profiles_updated_at before update on public.profiles
for each row execute function public.set_updated_at();
create trigger set_pets_updated_at before update on public.pets
for each row execute function public.set_updated_at();
create trigger set_posts_updated_at before update on public.posts
for each row execute function public.set_updated_at();
create trigger set_post_comments_updated_at before update on public.post_comments
for each row execute function public.set_updated_at();
create trigger set_reels_updated_at before update on public.reels
for each row execute function public.set_updated_at();
create trigger set_reel_comments_updated_at before update on public.reel_comments
for each row execute function public.set_updated_at();
create trigger set_conversations_updated_at before update on public.conversations
for each row execute function public.set_updated_at();
create trigger set_messages_updated_at before update on public.messages
for each row execute function public.set_updated_at();
create trigger set_message_requests_updated_at before update on public.message_requests
for each row execute function public.set_updated_at();
create trigger set_reports_updated_at before update on public.reports
for each row execute function public.set_updated_at();

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.are_users_blocked(a uuid, b uuid)
returns boolean
language sql
stable
as $$
  select exists (
    select 1
    from public.blocks bl
    where (bl.blocker_user_id = a and bl.blocked_user_id = b)
       or (bl.blocker_user_id = b and bl.blocked_user_id = a)
  );
$$;

create or replace function public.create_match_and_conversation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  reciprocal_swipe record;
  ordered_pet_a uuid;
  ordered_pet_b uuid;
  match_row public.pet_matches;
  owner_a uuid;
  owner_b uuid;
  conversation_id uuid;
begin
  if new.direction <> 'like' then
    return new;
  end if;

  select *
  into reciprocal_swipe
  from public.pet_swipes
  where source_pet_id = new.target_pet_id
    and target_pet_id = new.source_pet_id
    and direction = 'like'
  limit 1;

  if reciprocal_swipe is null then
    return new;
  end if;

  ordered_pet_a := least(new.source_pet_id, new.target_pet_id);
  ordered_pet_b := greatest(new.source_pet_id, new.target_pet_id);

  insert into public.pet_matches (pet_a_id, pet_b_id)
  values (ordered_pet_a, ordered_pet_b)
  on conflict (pet_a_id, pet_b_id) do update set created_at = public.pet_matches.created_at
  returning * into match_row;

  select owner_user_id into owner_a from public.pets where id = ordered_pet_a;
  select owner_user_id into owner_b from public.pets where id = ordered_pet_b;

  if owner_a is null or owner_b is null or public.are_users_blocked(owner_a, owner_b) then
    return new;
  end if;

  insert into public.conversations (kind, match_id, created_by_user_id, last_message_at)
  values ('match', match_row.id, owner_a, timezone('utc', now()))
  on conflict (match_id) do update set updated_at = timezone('utc', now())
  returning id into conversation_id;

  insert into public.conversation_participants (conversation_id, user_id, pet_id)
  values
    (conversation_id, owner_a, ordered_pet_a),
    (conversation_id, owner_b, ordered_pet_b)
  on conflict do nothing;

  insert into public.notifications (user_id, actor_user_id, actor_pet_id, type, title, body, entity_id)
  values
    (owner_a, owner_b, ordered_pet_b, 'match', 'Deu match!', 'Seu pet recebeu um match.', match_row.id),
    (owner_b, owner_a, ordered_pet_a, 'match', 'Deu match!', 'Seu pet recebeu um match.', match_row.id);

  return new;
end;
$$;

create trigger trigger_create_match_and_conversation
after insert on public.pet_swipes
for each row execute function public.create_match_and_conversation();

alter table public.profiles enable row level security;
alter table public.pets enable row level security;
alter table public.pet_media enable row level security;
alter table public.follows enable row level security;
alter table public.posts enable row level security;
alter table public.post_media enable row level security;
alter table public.post_likes enable row level security;
alter table public.post_comments enable row level security;
alter table public.stories enable row level security;
alter table public.story_views enable row level security;
alter table public.reels enable row level security;
alter table public.reel_likes enable row level security;
alter table public.reel_comments enable row level security;
alter table public.pet_swipes enable row level security;
alter table public.pet_matches enable row level security;
alter table public.conversations enable row level security;
alter table public.conversation_participants enable row level security;
alter table public.messages enable row level security;
alter table public.message_requests enable row level security;
alter table public.notifications enable row level security;
alter table public.blocks enable row level security;
alter table public.reports enable row level security;

create policy "profiles are public readable" on public.profiles
for select using (true);
create policy "profiles owner update" on public.profiles
for update using (auth.uid() = id);

create policy "pets are public readable" on public.pets
for select using (true);
create policy "pets owner insert" on public.pets
for insert with check (auth.uid() = owner_user_id);
create policy "pets owner update" on public.pets
for update using (auth.uid() = owner_user_id);
create policy "pets owner delete" on public.pets
for delete using (auth.uid() = owner_user_id);

create policy "pet_media public readable" on public.pet_media
for select using (true);
create policy "pet_media owner manage" on public.pet_media
for all using (
  exists (
    select 1 from public.pets p
    where p.id = pet_id and p.owner_user_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.pets p
    where p.id = pet_id and p.owner_user_id = auth.uid()
  )
);

create policy "follows public readable" on public.follows
for select using (true);
create policy "follow self insert only" on public.follows
for insert with check (auth.uid() = follower_user_id);
create policy "follow self delete only" on public.follows
for delete using (auth.uid() = follower_user_id);

create policy "posts public readable" on public.posts
for select using (true);
create policy "posts owner manage" on public.posts
for all using (
  exists (
    select 1 from public.pets p
    where p.id = pet_id and p.owner_user_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.pets p
    where p.id = pet_id and p.owner_user_id = auth.uid()
  )
);

create policy "post_media public readable" on public.post_media
for select using (true);
create policy "post_media owner manage" on public.post_media
for all using (
  exists (
    select 1
    from public.posts po
    join public.pets p on p.id = po.pet_id
    where po.id = post_id and p.owner_user_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.posts po
    join public.pets p on p.id = po.pet_id
    where po.id = post_id and p.owner_user_id = auth.uid()
  )
);

create policy "post_likes public readable" on public.post_likes
for select using (true);
create policy "post_likes self manage" on public.post_likes
for all using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "post_comments public readable" on public.post_comments
for select using (true);
create policy "post_comments self insert" on public.post_comments
for insert with check (auth.uid() = user_id);
create policy "post_comments self update" on public.post_comments
for update using (auth.uid() = user_id);
create policy "post_comments self delete" on public.post_comments
for delete using (auth.uid() = user_id);

create policy "stories public readable while active" on public.stories
for select using (expires_at > timezone('utc', now()));
create policy "stories owner manage" on public.stories
for all using (
  exists (
    select 1 from public.pets p
    where p.id = pet_id and p.owner_user_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.pets p
    where p.id = pet_id and p.owner_user_id = auth.uid()
  )
);

create policy "story_views participants readable" on public.story_views
for select using (true);
create policy "story_views self insert" on public.story_views
for insert with check (auth.uid() = viewer_user_id);

create policy "reels public readable" on public.reels
for select using (true);
create policy "reels owner manage" on public.reels
for all using (
  exists (
    select 1 from public.pets p
    where p.id = pet_id and p.owner_user_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.pets p
    where p.id = pet_id and p.owner_user_id = auth.uid()
  )
);

create policy "reel_likes public readable" on public.reel_likes
for select using (true);
create policy "reel_likes self manage" on public.reel_likes
for all using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "reel_comments public readable" on public.reel_comments
for select using (true);
create policy "reel_comments self manage" on public.reel_comments
for all using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "pet_swipes own pet only" on public.pet_swipes
for select using (
  auth.uid() = created_by_user_id
  or exists (
    select 1 from public.pets p where p.id in (source_pet_id, target_pet_id) and p.owner_user_id = auth.uid()
  )
);
create policy "pet_swipes create own pet only" on public.pet_swipes
for insert with check (
  auth.uid() = created_by_user_id
  and exists (
    select 1 from public.pets p where p.id = source_pet_id and p.owner_user_id = auth.uid()
  )
);

create policy "matches only owners see" on public.pet_matches
for select using (
  exists (
    select 1 from public.pets p
    where p.id in (pet_a_id, pet_b_id) and p.owner_user_id = auth.uid()
  )
);

create policy "conversations participants only" on public.conversations
for select using (
  exists (
    select 1 from public.conversation_participants cp
    where cp.conversation_id = id and cp.user_id = auth.uid()
  )
);

create policy "conversation_participants participants only" on public.conversation_participants
for select using (
  exists (
    select 1 from public.conversation_participants cp
    where cp.conversation_id = conversation_id and cp.user_id = auth.uid()
  )
);

create policy "messages participants readable" on public.messages
for select using (
  exists (
    select 1 from public.conversation_participants cp
    where cp.conversation_id = conversation_id and cp.user_id = auth.uid()
  )
);
create policy "messages sender is participant" on public.messages
for insert with check (
  auth.uid() = sender_user_id
  and exists (
    select 1 from public.conversation_participants cp
    where cp.conversation_id = conversation_id and cp.user_id = auth.uid()
  )
);

create policy "message_requests involved users only" on public.message_requests
for select using (auth.uid() in (sender_user_id, recipient_user_id));
create policy "message_requests sender insert" on public.message_requests
for insert with check (auth.uid() = sender_user_id and auth.uid() <> recipient_user_id);
create policy "message_requests recipient update" on public.message_requests
for update using (auth.uid() = recipient_user_id);

create policy "notifications recipient only" on public.notifications
for select using (auth.uid() = user_id);
create policy "notifications recipient update" on public.notifications
for update using (auth.uid() = user_id);

create policy "blocks owner manage" on public.blocks
for all using (auth.uid() = blocker_user_id)
with check (auth.uid() = blocker_user_id);

create policy "reports reporter manage" on public.reports
for select using (auth.uid() = reporter_user_id);
create policy "reports reporter insert" on public.reports
for insert with check (auth.uid() = reporter_user_id);
