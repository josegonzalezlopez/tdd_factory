import { z } from 'zod';

export const usernameSchema = z
    .string()
    .min(8, "El nombre de usuario debe tener al menos 8 caracteres");

export const passwordSchema = z
    .string()
    .min(12, "La contraseña debe tener al menos 12 caracteres")
    .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "La contraseña debe contener letras mayúsculas, minúsculas, números y símbolos especiales"
    );

export interface PasswordRequirement {
    label: string;
    met: boolean;
}

export const getPasswordRequirements = (password: string): PasswordRequirement[] => [
    { label: "Mínimo 12 caracteres", met: password.length >= 12 },
    { label: "Al menos una mayúscula (A-Z)", met: /[A-Z]/.test(password) },
    { label: "Al menos una minúscula (a-z)", met: /[a-z]/.test(password) },
    { label: "Al menos un número (0-9)", met: /\d/.test(password) },
    { label: "Al menos un símbolo (@$!%*?&)", met: /[@$!%*?&]/.test(password) },
];

const validateUsername = (username: string): boolean =>
    usernameSchema.safeParse(username).success;

const validatePassword = (password: string): boolean =>
    passwordSchema.safeParse(password).success;

export { validateUsername, validatePassword };
