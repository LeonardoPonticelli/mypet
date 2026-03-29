# Storage Strategy

Buckets:

- `avatars`: `users/<user_id>/avatar.<ext>` e `pets/<pet_id>/avatar.<ext>`
- `pet-media`: `pets/<pet_id>/gallery/<filename>`
- `post-media`: `pets/<pet_id>/posts/<post_id>/<filename>`
- `stories`: `pets/<pet_id>/stories/<story_id>/<filename>`
- `reels`: `pets/<pet_id>/reels/<reel_id>/<filename>`

Regras sugeridas:

- leitura publica para `avatars`, `post-media`, `stories` ativos e `reels`
- escrita permitida somente ao dono do `user_id` ou do `pet_id`
- validar ownership pelo path no frontend e por policy de bucket no Supabase

Exemplo de upload:

```ts
await supabase.storage.from("post-media").upload(
  `pets/${petId}/posts/${postId}/${fileName}`,
  file,
  { upsert: true, contentType: "image/jpeg" }
);
```
