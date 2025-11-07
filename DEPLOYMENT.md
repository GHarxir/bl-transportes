# Guía de Despliegue - B&L TRANSPORTES

## 🎯 Opciones de Hosting Gratuitas

### 1. Netlify (Recomendado)
**Ventajas:** Despliegue automático, dominio personalizado gratuito, SSL automático

#### Pasos:
1. Crear cuenta en [netlify.com](https://netlify.com)
2. Conectar con GitHub (opcional) o subir archivos manualmente
3. Arrastrar la carpeta `bl_transportes` a Netlify
4. ¡Listo! Obtienes un link como: `https://amazing-site-123456.netlify.app`

#### Configuración de Dominio Personalizado:
- Comprar dominio en cualquier registrador
- En Netlify: Site Settings > Domain Management
- Agregar dominio personalizado
- Configurar DNS según las instrucciones

### 2. Vercel
**Ventajas:** Despliegue ultra-rápido, optimizado para JavaScript

#### Pasos:
1. Crear cuenta en [vercel.com](https://vercel.com)
2. Conectar repositorio de GitHub o subir archivos
3. Vercel detecta automáticamente que es sitio estático
4. Obtienes link como: `https://bl-transportes-abc123.vercel.app`

### 3. GitHub Pages
**Ventajas:** Completamente gratuito, integrado con GitHub

#### Pasos:
1. Crear repositorio público en GitHub
2. Subir todos los archivos del sitio
3. En Settings > Pages
4. Seleccionar "Deploy from a branch" > main
5. Disponible en: `https://tu-usuario.github.io/nombre-repo`

### 4. Firebase Hosting
**Ventajas:** Red global rápida, fácil configuración

#### Pasos:
1. Crear proyecto en [firebase.google.com](https://firebase.google.com)
2. Instalar Firebase CLI: `npm install -g firebase-tools`
3. Inicializar: `firebase init hosting`
4. Desplegar: `firebase deploy`

## 🚀 Despliegue Rápido con Netlify

### Opción A: Arrastrar y Soltar (Más Fácil)
1. Ir a [netlify.com](https://netlify.com)
2. Crear cuenta gratuita
3. Arrastrar la carpeta `bl_transportes` al área de "Deploy"
4. Esperar 30 segundos
5. ¡Tu sitio está online!

### Opción B: Con GitHub
1. Crear repositorio en GitHub
2. Subir archivos del sitio
3. Conectar repositorio con Netlify
4. Configurar build (ninguno necesario para sitio estático)
5. Desplegar automáticamente

## 🔧 Configuración Post-Despliegue

### 1. Probar Funcionalidad
- ✅ Verificar que WhatsApp funciona
- ✅ Probar modo claro/oscuro
- ✅ Verificar responsive en móvil
- ✅ Comprobar navegación

### 2. Optimizaciones
- **Compresión de imágenes:** Optimizar el logo si es necesario
- **Cache:** Netlify lo maneja automáticamente
- **SEO:** Los meta tags ya están configurados

### 3. Configurar Dominio Personalizado

#### Ejemplo: bltransportes.com
1. **Comprar dominio** (Namecheap, GoDaddy, etc.)
2. **En Netlify:**
   - Site Settings > Domain Management
   - Add custom domain: `bltransportes.com`
3. **Configurar DNS:**
   ```
   Type: A Record
   Name: @
   Value: 75.2.60.5

   Type: CNAME
   Name: www
   Value: amazing-site-123456.netlify.app
   ```

## 📋 Checklist de Despliegue

### Antes del Despliegue
- [ ] Verificar que todos los archivos están incluidos
- [ ] Probar localmente la funcionalidad
- [ ] Verificar números de WhatsApp
- [ ] Comprobar que los enlaces funcionan

### Después del Despliegue
- [ ] Probar sitio en diferentes dispositivos
- [ ] Verificar velocidad de carga
- [ ] Comprobar que admin.html es accesible
- [ ] Probar envío de mensajes por WhatsApp
- [ ] Verificar modo claro/oscuro
- [ ] Comprobar que las animaciones funcionan

## 🔒 Configuración de Seguridad

### Proteger Panel de Administración
Para agregar contraseña al panel de admin:

1. **Crear archivo `.htaccess`** en el servidor:
```apache
AuthType Basic
AuthName "Acceso Restringido"
AuthUserFile /ruta/a/passwords
Require valid-user
```

2. **Generar contraseña:**
```bash
htpasswd -c /ruta/a/passwords usuario
```

### Alternativa Simple con JavaScript
Agregar al inicio de `admin.html`:
```html
<script>
if (prompt('Ingrese contraseña:') !== 'tu-password') {
    window.location.href = 'index.html';
}
</script>
```

## 🌐 URLs de Acceso

### Ejemplo con Netlify:
- **Página Principal:** `https://bl-transportes-123456.netlify.app`
- **Panel Admin:** `https://bl-transportes-123456.netlify.app/admin.html`

### Ejemplo con Dominio Personalizado:
- **Página Principal:** `https://bltransportes.com`
- **Panel Admin:** `https://bltransportes.com/admin`

## 📊 Monitoreo y Analytics

### Google Analytics (Opcional)
1. Crear cuenta en [analytics.google.com](https://analytics.google.com)
2. Obtener código de seguimiento
3. Agregar antes de `</head>` en ambos archivos HTML:
```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🛠️ Solución de Problemas Comunes

### WhatsApp no funciona
- Verificar formato del número: `+56982167483`
- Probar en diferentes navegadores
- Verificar que el mensaje no sea demasiado largo

### Página no carga estilos
- Verificar que `styles.css` esté en el mismo directorio
- Comprobar rutas relativas
- Revisar consola del navegador para errores

### Cambios no se guardan en admin
- Verificar que localStorage esté habilitado
- Comprobar espacio disponible en el navegador
- Probar en modo incógnito

### Modo oscuro no funciona
- Verificar que JavaScript esté habilitado
- Comprobar que `script.js` se cargue correctamente
- Revisar consola para errores JavaScript

## 📞 Soporte Técnico

Si necesitas ayuda con el despliegue:
1. **Verificar documentación** del hosting elegido
2. **Probar localmente** antes de subir
3. **Contactar soporte** del proveedor de hosting

## 🎉 ¡Listo para Usar!

Una vez desplegado, tu sitio estará disponible 24/7 y listo para recibir clientes. El panel de administración te permitirá actualizar el contenido cuando lo necesites.

**¡Tu página web profesional está lista para impulsar tu negocio de transporte!** 🚗💨