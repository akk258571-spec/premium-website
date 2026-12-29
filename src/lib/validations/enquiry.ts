import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Укажите имя").max(80, "Имя слишком длинное"),
  contact: z.string().trim().min(4, "Укажите контакт для ответа").max(120, "Контакт слишком длинный"),
  service: z.enum(["web", "telegram", "python", "other"], {
    error: "Выберите направление",
  }),
  brief: z.string().trim().min(10, "Добавьте немного деталей о задаче").max(3000, "Описание слишком длинное"),
  website: z.string().max(120).optional().default(""),
}).strict();

export type EnquiryInput = z.infer<typeof enquirySchema>;
