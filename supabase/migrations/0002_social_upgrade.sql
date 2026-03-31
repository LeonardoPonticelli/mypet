create type public.pet_species as enum ('dog', 'cat');
create type public.finder_intent as enum ('companionship', 'adoption');
create type public.comment_reaction_emoji as enum ('happy', 'sad', 'heart', 'cry');

alter table public.pets
add column if not exists species public.pet_species not null default 'dog',
add column if not exists vaccinated boolean not null default false,
add column if not exists available_for_companionship boolean not null default true,
add column if not exists available_for_adoption boolean not null default false;

alter table public.post_comments
add column if not exists parent_comment_id uuid references public.post_comments(id) on delete cascade;

create table if not exists public.post_comment_reactions (
  comment_id uuid not null references public.post_comments(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  emoji public.comment_reaction_emoji not null,
  created_at timestamptz not null default timezone('utc', now()),
  primary key (comment_id, user_id)
);

create table if not exists public.pet_finder_preferences (
  pet_id uuid primary key references public.pets(id) on delete cascade,
  intent public.finder_intent not null default 'companionship',
  preferred_sex public.pet_sex,
  max_distance_km integer not null default 30,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_post_comments_parent on public.post_comments(parent_comment_id, created_at asc);
create index if not exists idx_post_comment_reactions_comment on public.post_comment_reactions(comment_id);

create trigger set_pet_finder_preferences_updated_at before update on public.pet_finder_preferences
for each row execute function public.set_updated_at();

alter table public.post_comment_reactions enable row level security;
alter table public.pet_finder_preferences enable row level security;

create policy "post_comment_reactions public readable" on public.post_comment_reactions
for select using (true);

create policy "post_comment_reactions self manage" on public.post_comment_reactions
for all using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "pet_finder_preferences public readable" on public.pet_finder_preferences
for select using (true);

create policy "pet_finder_preferences owner manage" on public.pet_finder_preferences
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
