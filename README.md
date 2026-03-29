# PetMatch Social

PetMatch Social e um MVP mobile de rede social para pets inspirado em Instagram, Tinder e Reels. A base desta entrega foi organizada para crescer com Expo, React Native, TypeScript, Expo Router e Supabase.

## Visao Geral

O projeto foi estruturado por camadas leves e escalaveis:

- `app/`: roteamento e composicao de telas com Expo Router
- `src/components/`: UI reutilizavel e blocos de interface
- `src/features/`: dados e modulos por dominio
- `src/services/`: clientes externos, Supabase e API layer
- `src/hooks/`: hooks reutilizaveis para auth e dados
- `src/schemas/`: validacao com Zod
- `src/store/`: estado global leve com Zustand
- `supabase/`: schema SQL, policies, seeds e assets de backend

## Stack

- Expo + React Native + TypeScript
- Expo Router
- Zustand
- TanStack Query
- React Hook Form + Zod
- Supabase Auth, Postgres, Storage e Realtime
- `expo-image`
- `expo-av`
- `react-native-deck-swiper`

## Instalacao

```bash
npm install
copy .env.example .env
```

Preencha o arquivo `.env`:

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## Rodando no Expo

```bash
npm run start
```

Depois abra no Expo Go ou em simulador Android/iOS.

## Configurando o Supabase

1. Crie um projeto no Supabase.
2. Ative email/senha em Authentication.
3. Rode a migration `supabase/migrations/0001_petmatch_social.sql`.
4. Rode o seed `supabase/seeds/seed.sql`.
5. Crie os buckets:
   - `avatars`
   - `pet-media`
   - `post-media`
   - `stories`
   - `reels`
6. Aplique as regras descritas em [storage-strategy.md](/c:/Users/banmi/OneDrive/Área%20de%20Trabalho/ProjetoPetShop/supabase/policies/storage-strategy.md).

## Estrutura de Pastas

```text
app/
  (public)/
  (protected)/
    (tabs)/
    pets/
src/
  components/
    ui/
    feed/
    finder/
    chat/
  constants/
  features/
  hooks/
  lib/
  providers/
  schemas/
  services/
    api/
    supabase/
  store/
  types/
  utils/
supabase/
  migrations/
  seeds/
  functions/
  policies/
assets/
  images/
  icons/
  fonts/
```

## Banco de Dados

A migration inclui:

- profiles, pets e pet_media
- follows
- posts, post_media, post_likes e post_comments
- stories e story_views
- reels, reel_likes e reel_comments
- pet_swipes e pet_matches
- conversations, conversation_participants, messages e message_requests
- notifications, blocks e reports
- triggers de `updated_at`
- criacao automatica de profile ao criar usuario
- trigger de match que tambem libera conversa e gera notificacoes
- RLS basico coerente para leitura publica do social e leitura privada do chat

## Storage

Convencao sugerida:

- `avatars/users/<user_id>/avatar.jpg`
- `avatars/pets/<pet_id>/avatar.jpg`
- `pet-media/pets/<pet_id>/gallery/<filename>`
- `post-media/pets/<pet_id>/posts/<post_id>/<filename>`
- `stories/pets/<pet_id>/stories/<story_id>/<filename>`
- `reels/pets/<pet_id>/reels/<reel_id>/<filename>`

O helper inicial de upload fica em [storage.ts](/c:/Users/banmi/OneDrive/Área%20de%20Trabalho/ProjetoPetShop/src/services/supabase/storage.ts).

## Realtime

Realtime esta preparado para:

- novas mensagens
- atualizacao de chats
- eventos de match
- notificacoes

Helper inicial em [realtime.ts](/c:/Users/banmi/OneDrive/Área%20de%20Trabalho/ProjetoPetShop/src/services/supabase/realtime.ts).

## Proximos Passos

- conectar telas mockadas com queries e mutations reais do Supabase
- concluir CRUD completo de pet e perfil de usuario
- implementar feed paginado, comentarios e likes reais
- finalizar stories, reels, finder e filtros com dados reais
- conectar requests de mensagem, chats e realtime
- adicionar dark mode, testes e observabilidade
