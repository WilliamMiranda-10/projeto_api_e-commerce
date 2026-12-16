import z from "zod";
import AppError from "../errors/AppError.js";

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

export const updateCategorySchema = createCategorySchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "Preencha pelo menos um campo para atualizar."
  );



export const categoryIdSchema = z.object({
  id: z.uuid("O ID da categoria deve ser um UUID válido."),
});
