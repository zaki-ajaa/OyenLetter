import { z } from "zod";

export const cardSchema = z.object({
  to: z.string().trim().min(1).max(60),
  msg: z.string().trim().min(1).max(8000).refine((s) => s.split(/\s+/).length <= 1000, "Maksimal 1000 kata"),
  closing: z.string().trim().max(40).default("Dengan sayang"),
  game: z.enum(["catch", "seal", "none"]),
  secret: z.string().trim().max(300).default(""),
  pin: z.string().regex(/^(\d{4,8})?$/, "PIN harus 4-8 angka").default(""),
});
