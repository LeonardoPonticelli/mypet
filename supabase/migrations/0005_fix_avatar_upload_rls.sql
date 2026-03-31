drop policy if exists "avatars public read" on storage.objects;
drop policy if exists "avatars owner insert" on storage.objects;
drop policy if exists "avatars owner update" on storage.objects;
drop policy if exists "avatars owner delete" on storage.objects;

insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do update set public = excluded.public;

create policy "avatars public read"
on storage.objects
for select
using (bucket_id = 'avatars');

create policy "avatars owner insert"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'avatars'
  and (
    (
      (storage.foldername(name))[1] = 'users'
      and (storage.foldername(name))[2] = auth.uid()::text
    )
    or (
      (storage.foldername(name))[1] = 'pets'
      and exists (
        select 1
        from public.pets p
        where p.id::text = (storage.foldername(name))[2]
          and p.owner_user_id = auth.uid()
      )
    )
  )
);

create policy "avatars owner update"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'avatars'
  and (
    (
      (storage.foldername(name))[1] = 'users'
      and (storage.foldername(name))[2] = auth.uid()::text
    )
    or (
      (storage.foldername(name))[1] = 'pets'
      and exists (
        select 1
        from public.pets p
        where p.id::text = (storage.foldername(name))[2]
          and p.owner_user_id = auth.uid()
      )
    )
  )
)
with check (
  bucket_id = 'avatars'
  and (
    (
      (storage.foldername(name))[1] = 'users'
      and (storage.foldername(name))[2] = auth.uid()::text
    )
    or (
      (storage.foldername(name))[1] = 'pets'
      and exists (
        select 1
        from public.pets p
        where p.id::text = (storage.foldername(name))[2]
          and p.owner_user_id = auth.uid()
      )
    )
  )
);

create policy "avatars owner delete"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'avatars'
  and (
    (
      (storage.foldername(name))[1] = 'users'
      and (storage.foldername(name))[2] = auth.uid()::text
    )
    or (
      (storage.foldername(name))[1] = 'pets'
      and exists (
        select 1
        from public.pets p
        where p.id::text = (storage.foldername(name))[2]
          and p.owner_user_id = auth.uid()
      )
    )
  )
);

drop policy if exists "pets owner update" on public.pets;

create policy "pets owner update"
on public.pets
for update
to authenticated
using (auth.uid() = owner_user_id)
with check (auth.uid() = owner_user_id);
