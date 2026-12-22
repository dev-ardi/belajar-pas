import { z } from "zod";

export const identitySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Masukkan nama kamu agar hasil kuis bisa dipersonalisasi.")
    .max(80, "Nama maksimal 80 karakter."),
  email: z
    .string()
    .trim()
    .min(1, "Masukkan alamat email terlebih dahulu.")
    .email("Format email belum valid. Contoh: nama@email.com"),
});

export type IdentityFormValues = z.infer<typeof identitySchema>;
