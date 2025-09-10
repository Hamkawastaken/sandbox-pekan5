import { z } from "zod";

export const waitListSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Form tidak boleh kosong" })
    .email({ message: "Masukkan format email yang valid!" }),
  agree: z.literal(true, { message: "Harus dicentang" }),
});

export type WaitListFormValue = z.infer<typeof waitListSchema>;
