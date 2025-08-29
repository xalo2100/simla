# Instalador Pinokio — SaaS tipo Simla (NestJS + Next.js)

Este es un **script Pinokio** que instala, configura y lanza tu proyecto **SaaS** (backend Nest + frontend Next) a partir de un **REPO_URL**.

## ¿Qué hace?

- Clona tu repo (`REPO_URL`) en la carpeta `app/`
- Crea `backend/.env` y `frontend/.env.local` desde variables definidas en `_ENVIRONMENT` (o el formulario al instalar).
- Instala dependencias (`npm ci`) y construye ambos proyectos.
- (Opcional) Levanta **PostgreSQL** en Docker (`db_docker_up.json`).
- Semilla el **admin** (`seed_admin.json`).
- Arranca **backend** y **frontend** en modo daemon y te muestra el botón **Abrir Web** cuando el Frontend queda listo.

> Requisitos: **git** y **node** se manejan dentro de Pinokio; **Docker** solo si usas la DB en contenedor.

## Uso (desde Pinokio)

1. Abre Pinokio → **Discover** → **Download from URL** → Pega la URL de este repositorio (o arrastra esta carpeta al botón **Files**).
2. Entra a la app **SaaS (Installer)**.
3. Clic en **Configurar** (si quieres editar valores) o directo **Instalar**.
4. (Opcional) **DB (Docker)** → *Levantar Postgres*.
5. **Seed Admin** (crea usuario admin con `ADMIN_EMAIL`/`ADMIN_PASSWORD`).
6. **Iniciar Backend** y **Iniciar Frontend**.
7. Cuando salga **Abrir Web**, haz clic para abrir el panel.

## Variables clave

Edita `_ENVIRONMENT` o usa el botón **Configurar** en Pinokio (se guardan dentro de la app):

- `REPO_URL`: repo git con `backend/` y `frontend/` en la raíz.
- Backend: `PORT`, `CORS_ORIGIN`, `DB_*`, `JWT_SECRET`, `SUBS_ENABLED`, `TRIAL_DAYS`, `SUBS_GRACE_DAYS`, `LLM_PROVIDER`, `OPENAI_*`, `ADMIN_*`
- Frontend: `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_WS_URL`

## Estructura esperada del repo

```
app/
  backend/   # NestJS (npm run seed:admin, start:prod, build)
  frontend/  # Next.js (npm run build, start)
```

Si tu repo usa otros comandos, ajusta los JSON correspondientes.

---

Basado en la documentación oficial de Pinokio sobre **pinokio.js**, **scripts JSON**, **_ENVIRONMENT** y **Dynamic Menu**.