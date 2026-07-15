# Farmacia Frontend — Vue 3 + Vite

Diseño oscuro inspirado en el template Larkon de tus capturas de pantalla.

## Estructura

```
src/
├── assets/styles/main.css     # Tema oscuro (variables CSS, layout, tablas, badges, modales)
├── components/
│   ├── layout/Sidebar.vue     # Navegación lateral
│   ├── layout/Topbar.vue      # Barra superior (título, búsqueda, usuario)
│   └── ui/                    # Modal, StatusBadge, StatCard reutilizables
├── router/index.js            # Rutas + configuración CRUD por entidad
├── services/api.js            # Instancia de axios
└── views/
    ├── Dashboard.vue          # Estilo captura 1
    ├── Medicamentos.vue       # Estilo captura 2 (Product List)
    ├── Ventas.vue              # Estilo captura 3 (Invoices List)
    └── GenericCrudView.vue    # Vista CRUD reutilizable para el resto de catálogos
```

## Instalación

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Se abre en `http://localhost:5173`. Asegúrate de que el backend esté corriendo en `http://localhost:4000` (o ajusta `VITE_API_URL` en `.env`).

## Cómo están organizadas las vistas

- **Dashboard, Medicamentos y Ventas** son vistas hechas a la medida para reflejar el diseño de tus 3 capturas.
- **Casas Médicas, Proveedores, Presentaciones, Lotes, Compras, Clientes, Métodos de Pago, Roles y Usuarios** usan `GenericCrudView.vue`: un componente CRUD configurable (tabla + modal de formulario) definido por `meta.crud` en cada ruta dentro de `router/index.js`. Esto evita duplicar 9 vistas casi idénticas — si quieres personalizar alguna a futuro, basta con crear su propio `.vue` y cambiar el `component` de esa ruta.

## Notas

- No se usa `localStorage` ni librerías de iconos externas: los íconos son SVG simples incluidos directamente para mantener el proyecto ligero.
- Los badges de estado (`Activo/Inactivo`, `Pendiente/Completada/Cancelada`) se generan con el componente `StatusBadge.vue`.
