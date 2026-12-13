import z from "zod";

export const createCategorySchema = z.object({
  name: z
    .string()
    .min(2, "O nome da categoria deve ter pelo menos 2 caracteres."),
  description: z.string().optional(),
});
