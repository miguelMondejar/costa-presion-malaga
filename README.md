# CostaPresión Málaga

Web corporativa hecha con React, TypeScript, Vite y Tailwind CSS. Se publica como sitio estático y utiliza EmailJS para enviar solicitudes de presupuesto.

## Requisitos

- Node.js 20.19 o posterior y npm
- Cuenta de EmailJS con un servicio y dos plantillas: aviso y confirmación

## Desarrollo

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

Completa `.env.local` con los datos de EmailJS. Para probar y compilar:

```bash
npm test
npm run typecheck
npm run build
```
