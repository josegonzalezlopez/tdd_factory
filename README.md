# 🛡️ TDD Factory: AI-Agentic Development MVP

Este proyecto es un laboratorio de desarrollo orientado a la arquitectura robusta y la seguridad, construido mediante un flujo de trabajo de **Pair Programming con Inteligencia Artificial Local**. Se centra en la implementación de validaciones críticas utilizando **Test-Driven Development (TDD)** de forma automatizada.

## 🚀 Stack Tecnológico

- **Core:** [Next.js 14+](https://nextjs.org/) (App Router) & [TypeScript](https://www.typescriptlang.org/)
- **Validación:** [Zod](https://zod.dev/) (Esquemas de validación con tipado estricto)
- **Testing:** [Vitest](https://vitest.dev/) (Runner de tests ultrarrápido)
- **IA Orchestration:** [Aider](https://aider.chat/) (AI pair programming en la terminal)
- **Local LLM:** [Ollama](https://ollama.com/) (Ejecutando `qwen2.5:7b`)
- **OS:** [Fedora Linux](https://fedoraproject.org/)

## 🏗️ Arquitectura del Proyecto

La estructura sigue patrones modernos de organización para facilitar la escalabilidad y el mantenimiento, separando la lógica de negocio de los casos de prueba:

```text
TDD_FACTORY/
├── src/
│   ├── lib/            # Lógica de negocio y utilidades puras
│   │   └── authValidator.ts
│   └── __tests__/      # Suites de tests (Vitest)
│       └── authValidator.spec.ts
├── .aider.instructions.md  # Protocolo de comportamiento (Tech Lead Skill)
├── .aider.conf.yml     # Configuración persistente del agente
├── vitest.config.ts    # Configuración de testing con soporte de globales
└── tsconfig.json       # Configuración estricta de TypeScript