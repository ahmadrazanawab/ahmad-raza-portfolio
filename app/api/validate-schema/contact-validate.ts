import { z } from "zod";

const contactSchema = z.object({
    name: z.string().trim().min(3, { message: "Full name must be at least 3 characters long." }).max(50, { message: "Full name must not exceed 50 characters." }),
    email: z.string().trim().email({ message: "Please enter a valid email address." }),
    phone: z.string().trim().regex(/^\d{10}$/, { message: "Phone number must be exactly 10 digits." }),
    subject: z.string().trim().min(3, { message: "Subject must be at least 3 characters long." }).max(100, { message: "Subject must not exceed 100 characters." }),
    message: z.string().trim().min(5, { message: "Message must be at least 5 characters long." }).max(100, { message: "Message must not exceed 100 characters." }),
});

export { contactSchema };
export type contactInput = z.infer<typeof contactSchema>;
