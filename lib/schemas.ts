import { z } from "zod";

export const amostraSchema = z.object({
  data_coleta: z.string().min(1, "Informe a data da coleta"),
  grupo_abo: z.enum(["A", "B", "AB", "O"]),
  fator_rh: z.enum(["Positivo", "Negativo"]),
  sexo: z.enum(["Feminino", "Masculino", "Outro", "Não informado"]),
  idade: z.coerce.number().int().min(0).max(120),
  municipio: z.string().min(2, "Informe o município"),
  bairro: z.string().min(2, "Informe o bairro"),
  unidade_coleta: z.string().min(2, "Informe a unidade"),
  observacoes: z.string().optional(),
});

export type AmostraFormValues = z.infer<typeof amostraSchema>;
