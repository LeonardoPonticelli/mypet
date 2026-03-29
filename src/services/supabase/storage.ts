import { decode } from "base64-arraybuffer";
import { APP_CONFIG } from "@/constants/app";
import { supabase } from "@/services/supabase/client";

type UploadInput = {
  bucket: keyof typeof APP_CONFIG.storageBuckets;
  path: string;
  base64: string;
  contentType: string;
};

export const uploadBase64File = async ({ bucket, path, base64, contentType }: UploadInput) => {
  const bucketName = APP_CONFIG.storageBuckets[bucket];

  const { data, error } = await supabase.storage
    .from(bucketName)
    .upload(path, decode(base64), { contentType, upsert: true });

  if (error) throw error;

  const { data: publicUrlData } = supabase.storage.from(bucketName).getPublicUrl(data.path);
  return publicUrlData.publicUrl;
};
