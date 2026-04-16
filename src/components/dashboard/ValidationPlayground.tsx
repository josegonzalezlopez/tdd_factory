import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, ShieldAlert, Eye, EyeOff, User, Lock, CheckCircle2, XCircle } from 'lucide-react';
import {
    usernameSchema,
    passwordSchema,
    getPasswordRequirements,
    type PasswordRequirement,
} from '../../lib/authValidator';

interface FieldState {
    value: string;
    touched: boolean;
    error: string | null;
    valid: boolean;
}

const INITIAL_FIELD: FieldState = { value: '', touched: false, error: null, valid: false };

const RequirementRow = ({ req }: { req: PasswordRequirement }) => (
    <motion.li
        layout
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-2 text-xs"
    >
        <motion.span
            animate={{ scale: req.met ? [1, 1.3, 1] : 1 }}
            transition={{ duration: 0.25 }}
        >
            {req.met
                ? <CheckCircle2 size={13} className="text-emerald-400" />
                : <XCircle size={13} className="text-slate-600" />
            }
        </motion.span>
        <span className={req.met ? 'text-emerald-400' : 'text-slate-500'}>
            {req.label}
        </span>
    </motion.li>
);

export const ValidationPlayground = () => {
    const [username, setUsername] = useState<FieldState>(INITIAL_FIELD);
    const [password, setPassword] = useState<FieldState>(INITIAL_FIELD);
    const [showPassword, setShowPassword] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const requirements = getPasswordRequirements(password.value);
    const allRequirementsMet = requirements.every((r) => r.met);

    const handleUsername = useCallback((val: string) => {
        const result = usernameSchema.safeParse(val);
        setUsername({
            value: val,
            touched: true,
            error: result.success ? null : result.error.issues[0].message,
            valid: result.success,
        });
    }, []);

    const handlePassword = useCallback((val: string) => {
        const result = passwordSchema.safeParse(val);
        setPassword({
            value: val,
            touched: true,
            error: result.success ? null : result.error.issues[0].message,
            valid: result.success,
        });
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (username.valid && password.valid) {
            setSubmitted(true);
        } else {
            if (!username.touched) handleUsername(username.value);
            if (!password.touched) handlePassword(password.value);
        }
    };

    const formIsValid = username.valid && password.valid;

    if (submitted) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center gap-4 p-10 text-center"
            >
                <ShieldCheck size={56} className="text-emerald-400" />
                <h2 className="text-2xl font-bold text-white">Validación exitosa</h2>
                <p className="text-slate-400 text-sm">Las credenciales cumplen todos los requisitos de seguridad.</p>
                <button
                    onClick={() => {
                        setUsername(INITIAL_FIELD);
                        setPassword(INITIAL_FIELD);
                        setSubmitted(false);
                    }}
                    className="mt-2 px-5 py-2 text-sm rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 transition-colors"
                >
                    Reiniciar
                </button>
            </motion.div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0d0d0f] flex items-center justify-center p-4 font-mono">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="w-full max-w-md"
            >
                {/* Header */}
                <div className="mb-8 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-600/15 border border-blue-600/30">
                        <ShieldAlert size={22} className="text-blue-400" />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-white tracking-tight">
                            Validation Playground
                        </h1>
                        <p className="text-xs text-slate-500 mt-0.5">
                            Auth schema · Zod + Framer Motion
                        </p>
                    </div>
                    {/* Status pill */}
                    <motion.span
                        animate={{ backgroundColor: formIsValid ? '#05966920' : '#ffffff08' }}
                        className="ml-auto text-[10px] px-2.5 py-1 rounded-full border font-medium"
                        style={{
                            borderColor: formIsValid ? '#059669' : '#374151',
                            color: formIsValid ? '#34d399' : '#6b7280',
                        }}
                    >
                        {formIsValid ? 'READY' : 'PENDING'}
                    </motion.span>
                </div>

                {/* Form card */}
                <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="rounded-2xl border border-white/[0.06] bg-[#131316] shadow-2xl overflow-hidden"
                >
                    <div className="px-6 pt-6 pb-4 space-y-5">
                        {/* Username field */}
                        <div className="space-y-1.5">
                            <label className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                                Usuario
                            </label>
                            <div className="relative">
                                <User
                                    size={14}
                                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none"
                                />
                                <input
                                    type="text"
                                    value={username.value}
                                    onChange={(e) => handleUsername(e.target.value)}
                                    placeholder="min. 8 caracteres"
                                    autoComplete="username"
                                    className={[
                                        'w-full bg-[#0d0d0f] rounded-xl pl-9 pr-4 py-3 text-sm text-white placeholder:text-slate-700',
                                        'border outline-none transition-all duration-200',
                                        'focus:ring-1',
                                        username.touched && username.error
                                            ? 'border-red-500/60 focus:border-red-500 focus:ring-red-500/20'
                                            : username.valid
                                                ? 'border-emerald-500/50 focus:border-emerald-500 focus:ring-emerald-500/20'
                                                : 'border-white/[0.07] focus:border-blue-500/60 focus:ring-blue-500/10',
                                    ].join(' ')}
                                />
                            </div>
                            <AnimatePresence mode="wait">
                                {username.touched && username.error && (
                                    <motion.p
                                        key="username-err"
                                        initial={{ opacity: 0, y: -4 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -4 }}
                                        transition={{ duration: 0.15 }}
                                        className="text-[11px] text-red-400 flex items-center gap-1.5"
                                    >
                                        <XCircle size={11} />
                                        {username.error}
                                    </motion.p>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Password field */}
                        <div className="space-y-1.5">
                            <label className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                                Contraseña
                            </label>
                            <div className="relative">
                                <Lock
                                    size={14}
                                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none"
                                />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password.value}
                                    onChange={(e) => handlePassword(e.target.value)}
                                    placeholder="min. 12 caracteres complejos"
                                    autoComplete="new-password"
                                    className={[
                                        'w-full bg-[#0d0d0f] rounded-xl pl-9 pr-10 py-3 text-sm text-white placeholder:text-slate-700',
                                        'border outline-none transition-all duration-200',
                                        'focus:ring-1',
                                        password.touched && password.error
                                            ? 'border-red-500/60 focus:border-red-500 focus:ring-red-500/20'
                                            : password.valid
                                                ? 'border-emerald-500/50 focus:border-emerald-500 focus:ring-emerald-500/20'
                                                : 'border-white/[0.07] focus:border-blue-500/60 focus:ring-blue-500/10',
                                    ].join(' ')}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((v) => !v)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-400 transition-colors"
                                    aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                                >
                                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                                </button>
                            </div>

                            {/* Password strength bar */}
                            <AnimatePresence>
                                {password.touched && password.value.length > 0 && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="overflow-hidden"
                                    >
                                        {/* Requirements checklist */}
                                        <ul className="mt-3 space-y-1.5 pl-0.5">
                                            {requirements.map((req) => (
                                                <RequirementRow key={req.label} req={req} />
                                            ))}
                                        </ul>

                                        {/* Progress bar */}
                                        <div className="mt-3 h-1 rounded-full bg-slate-800 overflow-hidden">
                                            <motion.div
                                                className="h-full rounded-full"
                                                animate={{
                                                    width: `${(requirements.filter((r) => r.met).length / requirements.length) * 100}%`,
                                                    backgroundColor: allRequirementsMet
                                                        ? '#10b981'
                                                        : requirements.filter((r) => r.met).length >= 3
                                                            ? '#f59e0b'
                                                            : '#ef4444',
                                                }}
                                                transition={{ duration: 0.3, ease: 'easeOut' }}
                                            />
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-white/[0.04] mx-6" />

                    {/* Footer */}
                    <div className="px-6 py-4">
                        <motion.button
                            type="submit"
                            whileTap={{ scale: 0.97 }}
                            animate={{
                                backgroundColor: formIsValid ? '#1d4ed8' : '#1e293b',
                            }}
                            transition={{ duration: 0.2 }}
                            className={[
                                'w-full py-3 rounded-xl text-sm font-semibold tracking-wide transition-colors',
                                formIsValid
                                    ? 'text-white hover:bg-blue-500 cursor-pointer'
                                    : 'text-slate-500 cursor-not-allowed',
                            ].join(' ')}
                        >
                            {formIsValid ? 'Verificar credenciales →' : 'Completar requisitos'}
                        </motion.button>
                    </div>
                </form>

                {/* Footer metadata */}
                <p className="mt-4 text-center text-[10px] text-slate-700 tracking-wider">
                    TDD FACTORY · ZOD v4 · REACT 19 · FRAMER MOTION 12
                </p>
            </motion.div>
        </div>
    );
};
