with ranked_pets as (
  select
    id,
    row_number() over (
      partition by owner_user_id
      order by is_primary desc, created_at asc, id asc
    ) as row_num
  from public.pets
)
delete from public.pets
where id in (
  select id
  from ranked_pets
  where row_num > 1
);

create unique index if not exists idx_pets_owner_user_unique on public.pets(owner_user_id);
