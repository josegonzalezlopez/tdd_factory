import { z } from 'zod';

const validateUsername = (username: string): boolean => {
    const usernameSchema = z.string().min(8, "El nombre de usuario debe tener al menos 8 caracteres");
    return usernameSchema.safeParse(username).success;
};

const validatePassword = (password: string): boolean => {
    const passwordSchema = z
        .string()
        .min(12, "La contraseña debe tener al menos 12 caracteres")
        .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, "La contraseña debe contener letras mayúsculas, minúsculas, números y símbolos especiales");
    return passwordSchema.safeParse(password).success;
};

export { validateUsername, validatePassword };
