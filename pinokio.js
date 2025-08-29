const path = require("path");
module.exports = {
  version: "2.0",
  title: "Simla-like SaaS (NestJS+Next) — Installer",
  description: "Instala, configura y lanza el mono-repo (backend+frontend) desde tu REPO_URL con trial de 7 días y agentes IA.",
  icon: "icon.png",
  // Optional prerequisites (visible on info page)
  pre: [{
    title: "Docker (opcional para DB)",
    description: "Si no tienes PostgreSQL local, puedes usar un contenedor. Instala Docker Desktop.",
    href: "https://www.docker.com/"
  }],
  // Dynamic sidebar
  menu: async (kernel, info) => {
    const installed = await info.exists("app");
    const beRunning = await info.running("start_backend.json");
    const feRunning = await info.running("start_frontend.json");
    const url = (await info.local("start_frontend.json") || {}).url;

    if (!installed) {
      return [
        { icon: "fa-solid fa-plug", default: true, text: "Instalar", href: "install.json" },
        { icon: "fa-solid fa-gear", text: "Configurar", href: "configure" }
      ];
    }

    const items = [];

    // Quick open
    if (url) items.push({ icon: "fa-solid fa-rocket", text: "Abrir Web", href: url });

    // DB helpers
    items.push({
      icon: "fa-solid fa-database",
      text: "DB (Docker)",
      menu: [
        { text: "Levantar Postgres", icon: "fa-solid fa-play", href: "db_docker_up.json" },
        { text: "Parar Postgres", icon: "fa-solid fa-stop", href: "db_docker_down.json" },
      ]
    });

    // Backend controls
    items.push({
      icon: "fa-solid fa-server",
      text: "Backend",
      menu: [
        { text: "Seed Admin", icon: "fa-solid fa-seedling", href: "seed_admin.json" },
        { text: beRunning ? "Terminal (backend)" : "Iniciar Backend", icon: "fa-solid fa-power-off", href: "start_backend.json" },
        { text: "Detener Backend", icon: "fa-solid fa-stop", href: "stop_backend.json" },
      ]
    });

    // Frontend controls
    items.push({
      icon: "fa-brands fa-react",
      text: "Frontend",
      menu: [
        { text: feRunning ? "Terminal (frontend)" : "Iniciar Frontend", icon: "fa-solid fa-power-off", href: "start_frontend.json" },
        { text: "Detener Frontend", icon: "fa-solid fa-stop", href: "stop_frontend.json" },
      ]
    });

    // Utilities
    items.push({
      icon: "fa-solid fa-wrench",
      text: "Utilidades",
      menu: [
        { text: "Build (be+fe)", icon: "fa-solid fa-hammer", href: "build.json" },
        { text: "Reinstalar", icon: "fa-solid fa-plug", href: "install.json" },
        { text: "Factory Reset", icon: "fa-solid fa-broom", href: "reset.json" },
        { text: "Configurar", icon: "fa-solid fa-gear", href: "configure" }
      ]
    });

    return items;
  }
}