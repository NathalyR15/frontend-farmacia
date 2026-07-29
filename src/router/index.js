import { createRouter, createWebHistory } from 'vue-router'

import Dashboard from '../views/Dashboard.vue'
import Medicamentos from '../views/Medicamentos.vue'
import Ventas from '../views/Ventas.vue'
import GenericCrudView from '../views/GenericCrudView.vue'
import Login from '../views/Login.vue'
import Alertas from '../views/Alertas.vue'
import Reportes from '../views/Reportes.vue'
import Configuracion from '../views/Configuracion.vue'
import HistorialClientes from '../views/HistorialClientes.vue'
import ComprobanteVenta from '../views/ComprobanteVenta.vue'
import { isAuthenticated } from '../services/auth'

const routes = [
  { path: '/login', name: 'login', component: Login, meta: { title: 'Ingresar', public: true } },
  { path: '/', name: 'dashboard', component: Dashboard, meta: { title: 'Dashboard' } },
  { path: '/medicamentos', name: 'medicamentos', component: Medicamentos, meta: { title: 'Product List' } },
  { path: '/ventas', name: 'ventas', component: Ventas, meta: { title: 'Invoices List' } },
  { path: '/ventas/:id/comprobante', name: 'comprobante-venta', component: ComprobanteVenta, meta: { title: 'Comprobante de venta' } },
  { path: '/alertas', name: 'alertas', component: Alertas, meta: { title: 'Alertas' } },
  { path: '/reportes', name: 'reportes', component: Reportes, meta: { title: 'Reportes' } },
  { path: '/configuracion', name: 'configuracion', component: Configuracion, meta: { title: 'Configuración' } },
  { path: '/historial-clientes', name: 'historial-clientes', component: HistorialClientes, meta: { title: 'Historial de Clientes' } },

  {
    path: '/devoluciones',
    component: GenericCrudView,
    meta: {
      title: 'Devoluciones',
      crud: {
        title: 'Devoluciones',
        entityName: 'Devolución',
        endpoint: '/devoluciones',
        pk: 'id_devolucion',
        columns: [
          { key: 'tipo_devolucion', label: 'Tipo' },
          { key: 'medicamento.nombre_medicamento', label: 'Medicamento' },
          { key: 'cantidad_devolucion', label: 'Cantidad' },
          { key: 'subtotal_devolucion', label: 'Subtotal', money: true },
          { key: 'fecha_devolucion', label: 'Fecha' },
          { key: 'estado_devolucion', label: 'Estado', type: 'enum' }
        ],
        fields: [
          { key: 'tipo_devolucion', label: 'Tipo', type: 'select', required: true,
            optionsStatic: [{ value: 'cliente', label: 'De cliente' }, { value: 'proveedor', label: 'Hacia proveedor' }] },
          { key: 'id_medicamento', label: 'Medicamento', type: 'select', optionsEndpoint: '/medicamentos', optionValue: 'id_medicamento', optionLabel: 'nombre_medicamento', required: true },
          { key: 'id_cliente', label: 'Cliente (si es devolución de cliente)', type: 'select', optionsEndpoint: '/clientes', optionValue: 'id_cliente', optionLabel: 'nombre_cliente' },
          { key: 'id_proveedor', label: 'Proveedor (si es hacia proveedor)', type: 'select', optionsEndpoint: '/proveedores', optionValue: 'id_proveedor', optionLabel: 'nombre_proveedor' },
          { key: 'cantidad_devolucion', label: 'Cantidad', type: 'number', required: true },
          { key: 'subtotal_devolucion', label: 'Subtotal', type: 'number', required: true },
          { key: 'motivo_devolucion', label: 'Motivo', type: 'text', required: true },
          { key: 'fecha_devolucion', label: 'Fecha', type: 'date', required: true }
        ]
      }
    }
  },

  {
    path: '/casas-medicas',
    component: GenericCrudView,
    meta: {
      title: 'Casas Médicas',
      crud: {
        title: 'Casas Médicas',
        entityName: 'Casa Médica',
        endpoint: '/casas-medicas',
        pk: 'id_casa_medica',
        columns: [
          { key: 'nombre_casa_medica', label: 'Nombre' },
          { key: 'estado_casa_medica', label: 'Estado', type: 'boolean' }
        ],
        fields: [
          { key: 'nombre_casa_medica', label: 'Nombre', type: 'text', required: true },
          { key: 'estado_casa_medica', label: 'Activo', type: 'boolean', default: true }
        ]
      }
    }
  },

  {
    path: '/proveedores',
    component: GenericCrudView,
    meta: {
      title: 'Proveedores',
      crud: {
        title: 'Proveedores',
        entityName: 'Proveedor',
        endpoint: '/proveedores',
        pk: 'id_proveedor',
        columns: [
          { key: 'nombre_proveedor', label: 'Nombre' },
          { key: 'telefono_proveedor', label: 'Teléfono' },
          { key: 'correo_proveedor', label: 'Correo' },
          { key: 'casaMedica.nombre_casa_medica', label: 'Casa Médica' },
          { key: 'estado_proveedor', label: 'Estado', type: 'boolean' }
        ],
        fields: [
          { key: 'nombre_proveedor', label: 'Nombre', type: 'text', required: true },
          { key: 'telefono_proveedor', label: 'Teléfono', type: 'text' },
          { key: 'direccion_proveedor', label: 'Dirección', type: 'text' },
          { key: 'correo_proveedor', label: 'Correo', type: 'text' },
          { key: 'id_casa_medica', label: 'Casa Médica', type: 'select', optionsEndpoint: '/casas-medicas', optionValue: 'id_casa_medica', optionLabel: 'nombre_casa_medica', required: true },
          { key: 'estado_proveedor', label: 'Activo', type: 'boolean', default: true }
        ]
      }
    }
  },

  {
    path: '/presentaciones',
    component: GenericCrudView,
    meta: {
      title: 'Presentaciones',
      crud: {
        title: 'Presentaciones',
        entityName: 'Presentación',
        endpoint: '/presentaciones',
        pk: 'id_presentacion',
        columns: [
          { key: 'nombre_presentacion', label: 'Nombre' },
          { key: 'estado_presentacion', label: 'Estado', type: 'boolean' }
        ],
        fields: [
          { key: 'nombre_presentacion', label: 'Nombre', type: 'text', required: true },
          { key: 'estado_presentacion', label: 'Activo', type: 'boolean', default: true }
        ]
      }
    }
  },

  {
    path: '/lotes',
    component: GenericCrudView,
    meta: {
      title: 'Lotes',
      crud: {
        title: 'Lotes',
        entityName: 'Lote',
        endpoint: '/lotes',
        pk: 'id_lote',
        columns: [
          { key: 'medicamento.nombre_medicamento', label: 'Medicamento' },
          { key: 'fecha_produccion', label: 'Producción' },
          { key: 'fecha_vencimiento', label: 'Vencimiento' },
          { key: 'existencia_lote', label: 'Existencia' },
          { key: 'estado_lote', label: 'Estado', type: 'boolean' }
        ],
        fields: [
          { key: 'id_medicamento', label: 'Medicamento', type: 'select', optionsEndpoint: '/medicamentos', optionValue: 'id_medicamento', optionLabel: 'nombre_medicamento', required: true },
          { key: 'fecha_produccion', label: 'Fecha de producción', type: 'date', required: true },
          { key: 'fecha_vencimiento', label: 'Fecha de vencimiento', type: 'date', required: true },
          { key: 'precio_lote', label: 'Precio del lote', type: 'number', required: true },
          { key: 'existencia_lote', label: 'Existencia', type: 'number', required: true },
          { key: 'estado_lote', label: 'Activo', type: 'boolean', default: true }
        ]
      }
    }
  },

  {
    path: '/compras',
    component: GenericCrudView,
    meta: {
      title: 'Compras',
      crud: {
        title: 'Compras',
        entityName: 'Compra',
        endpoint: '/compras',
        pk: 'id_compra',
        columns: [
          { key: 'proveedor.nombre_proveedor', label: 'Proveedor' },
          { key: 'fecha_compra', label: 'Fecha' },
          { key: 'total_compra', label: 'Total', money: true },
          { key: 'estado_compra', label: 'Estado', type: 'enum' }
        ],
        fields: [
          { key: 'id_proveedor', label: 'Proveedor', type: 'select', optionsEndpoint: '/proveedores', optionValue: 'id_proveedor', optionLabel: 'nombre_proveedor', required: true },
          { key: 'fecha_compra', label: 'Fecha de compra', type: 'date', required: true },
          { key: 'total_compra', label: 'Total', type: 'number', required: true }
        ]
      }
    }
  },

  {
    path: '/clientes',
    component: GenericCrudView,
    meta: {
      title: 'Clientes',
      crud: {
        title: 'Clientes',
        entityName: 'Cliente',
        endpoint: '/clientes',
        pk: 'id_cliente',
        columns: [
          { key: 'nombre_cliente', label: 'Nombre' },
          { key: 'nit_cliente', label: 'NIT' },
          { key: 'estado_cliente', label: 'Estado', type: 'boolean' }
        ],
        fields: [
          { key: 'nombre_cliente', label: 'Nombre', type: 'text', required: true },
          { key: 'nit_cliente', label: 'NIT', type: 'text' },
          { key: 'estado_cliente', label: 'Activo', type: 'boolean', default: true }
        ]
      }
    }
  },

  {
    path: '/metodos-pago',
    component: GenericCrudView,
    meta: {
      title: 'Métodos de Pago',
      crud: {
        title: 'Métodos de Pago',
        entityName: 'Método de Pago',
        endpoint: '/metodos-pago',
        pk: 'id_metodo_pago',
        columns: [
          { key: 'nombre_metodo_pago', label: 'Nombre' },
          { key: 'cuenta_metodo_pago', label: 'Cuenta' },
          { key: 'estado_metodo_pago', label: 'Estado', type: 'boolean' }
        ],
        fields: [
          { key: 'nombre_metodo_pago', label: 'Nombre', type: 'text', required: true },
          { key: 'cuenta_metodo_pago', label: 'Cuenta', type: 'text' },
          { key: 'estado_metodo_pago', label: 'Activo', type: 'boolean', default: true }
        ]
      }
    }
  },

  {
    path: '/roles',
    component: GenericCrudView,
    meta: {
      title: 'Roles',
      crud: {
        title: 'Roles',
        entityName: 'Rol',
        endpoint: '/roles',
        pk: 'id_rol',
        columns: [
          { key: 'nombre_rol', label: 'Nombre' },
          { key: 'estado_rol', label: 'Estado', type: 'boolean' }
        ],
        fields: [
          { key: 'nombre_rol', label: 'Nombre', type: 'text', required: true },
          { key: 'estado_rol', label: 'Activo', type: 'boolean', default: true }
        ]
      }
    }
  },

  {
    path: '/usuarios',
    component: GenericCrudView,
    meta: {
      title: 'Usuarios',
      crud: {
        title: 'Usuarios',
        entityName: 'Usuario',
        endpoint: '/usuarios',
        pk: 'id_usuario',
        columns: [
          { key: 'nombre_usuario', label: 'Nombre' },
          { key: 'usuario', label: 'Usuario' },
          { key: 'correo_usuario', label: 'Correo' },
          { key: 'rol.nombre_rol', label: 'Rol' },
          { key: 'estado_usuario', label: 'Estado', type: 'boolean' }
        ],
        fields: [
          { key: 'nombre_usuario', label: 'Nombre completo', type: 'text', required: true },
          { key: 'usuario', label: 'Usuario', type: 'text', required: true },
          { key: 'password', label: 'Contraseña', type: 'password', required: true },
          { key: 'correo_usuario', label: 'Correo', type: 'text' },
          { key: 'telefono_usuario', label: 'Teléfono', type: 'text' },
          { key: 'dpi_usuario', label: 'DPI', type: 'text' },
          { key: 'id_rol', label: 'Rol', type: 'select', optionsEndpoint: '/roles', optionValue: 'id_rol', optionLabel: 'nombre_rol', required: true },
          { key: 'estado_usuario', label: 'Activo', type: 'boolean', default: true }
        ]
      }
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  if (!to.meta.public && !isAuthenticated()) {
    return { name: 'login' }
  }
  if (to.name === 'login' && isAuthenticated()) {
    return { name: 'dashboard' }
  }
  return true
})

export default router
