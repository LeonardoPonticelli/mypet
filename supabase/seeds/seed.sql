insert into public.profiles (id, email, name, username, avatar_url, bio)
values
  ('11111111-1111-1111-1111-111111111111', 'marina@example.com', 'Marina', 'marina.petlover', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330', 'Mae da Luna e apaixonada por cachorros.'),
  ('22222222-2222-2222-2222-222222222222', 'leo@example.com', 'Leo', 'leo.dogs', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e', 'Tutor do Thor e fan de aventuras ao ar livre.');

insert into public.pets (id, owner_user_id, name, slug, avatar_url, breed, color, weight_kg, age_months, size, sex, bio, city, state, is_primary)
values
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', 'Luna', 'luna', 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b', 'Vira-lata', 'Caramelo', 12.0, 36, 'medium', 'female', 'Ama parque, vento na janela e petiscos crocantes.', 'Sao Paulo', 'SP', true),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '22222222-2222-2222-2222-222222222222', 'Thor', 'thor', 'https://images.unsplash.com/photo-1517849845537-4d257902454a', 'Golden Retriever', 'Dourado', 30.0, 48, 'large', 'male', 'Especialista em piscina, corridas e poses para foto.', 'Campinas', 'SP', true);

insert into public.posts (id, pet_id, caption, media_kind)
values
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Passeio lindo no parque hoje.', 'image'),
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Dia oficial de piscina.', 'image');

insert into public.post_media (post_id, file_url, storage_path, media_kind, sort_order)
values
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b', 'post-media/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa/posts/post-1/image-1.jpg', 'image', 0),
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', 'https://images.unsplash.com/photo-1517849845537-4d257902454a', 'post-media/bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb/posts/post-2/image-1.jpg', 'image', 0);

insert into public.stories (pet_id, media_url, storage_path, media_kind)
values
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b', 'stories/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa/story-1.jpg', 'image');

insert into public.reels (id, pet_id, caption, video_url, storage_path)
values
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Zoomies pos banho', 'https://www.w3schools.com/html/mov_bbb.mp4', 'reels/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa/reel-1.mp4');

insert into public.follows (follower_user_id, followed_pet_id)
values
  ('11111111-1111-1111-1111-111111111111', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'),
  ('22222222-2222-2222-2222-222222222222', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa');

insert into public.pet_swipes (source_pet_id, target_pet_id, direction, created_by_user_id)
values
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'like', '11111111-1111-1111-1111-111111111111'),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'like', '22222222-2222-2222-2222-222222222222');
