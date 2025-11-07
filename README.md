# B&L TRANSPORTES - Sitio Web

Sitio web profesional para servicios de transporte personal en Rancagua y alrededores, con panel de administración integrado.

## 🚀 Características

### Página Principal (index.html)
- **Diseño moderno y minimalista** con modo claro/oscuro
- **Responsive** - se adapta a móviles, tablets y escritorio
- **Integración con WhatsApp** para contacto directo
- **5 tipos de servicios** con mensajes automáticos
- **Animaciones suaves** y efectos visuales
- **SEO optimizado** con meta tags apropiados

### Panel de Administración (admin.html)
- **Modificación en tiempo real** del contenido
- **Gestión de servicios** completa
- **Configuración general** de la empresa
- **Exportar/Importar** configuraciones
- **Vista previa** de cambios antes de aplicar
- **Auto-guardado** cada 30 segundos

## 📁 Estructura de Archivos

```
bl_transportes/
├── index.html          # Página principal para clientes
├── admin.html          # Panel de administración
├── styles.css          # Estilos de la página principal
├── admin-styles.css    # Estilos del panel de administración
├── script.js           # JavaScript de la página principal
├── admin-script.js     # JavaScript del panel de administración
├── sync.js             # Script de sincronización automática
└── README.md           # Este archivo
```

## 🛠️ Instrucciones de Uso

### 1. Página Principal
**Archivo:** `index.html`

**URL de acceso:** `tu-dominio.com/index.html`

**Funcionalidades:**
- **Toggle modo claro/oscuro:** Botón en la esquina superior derecha
- **Servicios:** 5 tipos de transporte con botones que abren WhatsApp
- **Navegación suave:** Click en "Servicios" o "Contacto" para navegar
- **Contacto directo:** Click en cualquier botón abre WhatsApp con mensaje específico

### 2. Panel de Administración
**Archivo:** `admin.html`

**URL de acceso:** `tu-dominio.com/admin.html`

**Instrucciones de uso:**

#### Configuración General
1. **Nombre de la Empresa:** Cambiar el nombre principal
2. **Tagline:** Frase descriptiva principal
3. **Ubicación:** Ciudad y región de servicio
4. **Descripción:** Texto principal del sitio
5. **Número de WhatsApp:** Solo números (el script agrega automáticamente el código de país)

#### Gestión de Servicios
Para cada uno de los 5 servicios:
1. **Título:** Nombre del servicio
2. **Ícono:** Seleccionar entre: car, building, plane, clock, suitcase
3. **Descripción:** Explicación del servicio
4. **Mensaje WhatsApp:** Texto que se envía automáticamente

#### Acciones Disponibles
- **Guardar Cambios:** Guarda toda la configuración
- **Vista Previa:** Muestra qué se va a cambiar
- **Exportar Configuración:** Descarga un archivo JSON con la configuración
- **Importar Configuración:** Carga una configuración desde archivo
- **Restablecer Valores:** Vuelve a la configuración por defecto
- **Limpiar Datos:** Elimina toda la configuración guardada

### 3. Personalización de Enlaces

#### Opción 1: Dominio Personalizado (Recomendado)
- Comprar un dominio (ej: `bltransportes.com`)
- Configurar el hosting para que:
  - `bltransportes.com` → página principal
  - `bltransportes.com/admin` → panel de administración

#### Opción 2: Subdirectorios
- `tu-hosting.com/bl-transport/` → página principal
- `tu-hosting.com/bl-transport/admin/` → panel de administración

#### Opción 3: Dominios Gratuitos
- **Netlify:** Conectar repositorio de GitHub
- **Vercel:** Despliegue automático desde código
- **GitHub Pages:** Hosting gratuito

## 📱 Integración con WhatsApp

### Número de Contacto
**Actual:** +56 9 8216 7483

### Mensajes Automáticos
- **Transporte Personal:** Consulta general de servicios
- **Transporte Ejecutivo:** Solicitud de cotización premium
- **Traslados al Aeropuerto:** Coordinación de vuelos
- **Servicios por Hora:** Información de tarifas por tiempo
- **Transporte de Equipaje:** Consulta de vehículos para bultos

### Cómo Cambiar el Número
1. Ir al panel de administración
2. En "Configuración General", cambiar "Número de WhatsApp"
3. Solo ingresar números (sin espacios ni símbolos)
4. El sistema automáticamente formatea el número completo

## 🎨 Personalización Visual

### Colores Principales
- **Azul Corporativo:** #2C5AA0
- **Azul Oscuro:** #22457C
- **Modo Oscuro:** Acentos en azul #5D85C7

### Modificar Colores
En `styles.css` y `admin-styles.css`, buscar la sección `:root` y modificar las variables CSS.

### Logo
El logo está integrado como SVG y se adapta automáticamente al tema claro/oscuro.

## 🔧 Funcionalidades Avanzadas

### Auto-guardado
- Los cambios se guardan automáticamente cada 30 segundos
- Se mantiene un backup en `localStorage` del navegador

### Sincronización en Tiempo Real
- La página principal se actualiza automáticamente
- Los cambios del panel de administración se reflejan inmediatamente

### Responsive Design
- **Móvil (< 768px):** Menú colapsable, 1 columna de servicios
- **Tablet (768px-1024px):** 2 columnas de servicios
- **Desktop (> 1024px):** 3 columnas de servicios, navegación completa

## 🚀 Despliegue

### Hosting Recomendado
1. **Netlify** (Gratuito): Conectar con GitHub
2. **Vercel** (Gratuito): Despliegue automático
3. **GitHub Pages** (Gratuito): Hosting directo desde repositorio

### Pasos para Despliegue
1. Subir todos los archivos a un hosting
2. Asegurar que `index.html` esté en la raíz
3. Verificar que `admin.html` sea accesible
4. Probar la funcionalidad de WhatsApp

## 📞 Soporte

### Contacto del Desarrollador
- **Email:** [Tu email de contacto]
- **WhatsApp:** [Tu número de soporte]

### Problemas Comunes

#### WhatsApp no abre
1. Verificar que el número en configuración sea correcto
2. Asegurarse de incluir código de país (+56 para Chile)
3. Probar en diferentes navegadores

#### Cambios no se guardan
1. Verificar que JavaScript esté habilitado
2. Comprobar espacio disponible en localStorage
3. Limpiar caché del navegador

#### Página no se actualiza
1. Forzar actualización: `Ctrl + F5` o `Ctrl + Shift + R`
2. Verificar que `sync.js` esté cargado correctamente

## 🔒 Seguridad

- El panel de administración es de acceso libre pero sin autenticación
- Para mayor seguridad, se recomienda proteger `admin.html` con contraseña
- Los datos se guardan localmente en el navegador del usuario

## 📈 Mejoras Futuras

- [ ] Sistema de autenticación para admin
- [ ] Galería de imágenes para servicios
- [ ] Sistema de citas y reservas
- [ ] Panel de estadísticas de visitas
- [ ] Integración con Google Maps
- [ ] Chat en vivo integrado

---

**Desarrollado para B&L TRANSPORTES** 🚗
*Transporte confiable y profesional en Rancagua y alrededores*