import { supabase } from "@/services/supabase/client";

export const subscribeToInserts = (
  channelName: string,
  table: string,
  callback: (payload: unknown) => void,
  filter?: string,
) =>
  supabase
    .channel(channelName)
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table,
        filter,
      },
      callback,
    )
    .subscribe();
