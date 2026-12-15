import z from "zod";

export const createCategorySchema = z.object({
  name: z
    .string({
      error: (issue) =>
        issue.input === undefined
          ? "O nome da categoria é obrigatório."
          : "O nome da categoria dever ser um texto.",
    })
    .min(1, "O nome da categoria deve ter pelo menos 2 caracteres."),

  description: z.string().optional(),
});

export const categoryIdSchema = z.object({
  id: z.uuid("O ID da categoria deve ser um UUID válido."),
});
