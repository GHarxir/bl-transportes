// Script de sincronización para la página principal
// Este script permite que la página principal se actualice automáticamente
// cuando se hagan cambios desde el panel de administración

(function() {
    'use strict';
    
    // Configuración de WhatsApp
    const WHATSAPP_NUMBER = '56982167483';
    
    // Mensajes predefinidos para cada servicio
    const WHATSAPP_MESSAGES = {
        personal: 'Hola, estoy interesado en transporte personal desde Rancagua. ¿Podrían darme más información?',
        ejecutivo: 'Hola, quisiera cotizar un servicio de transporte ejecutivo. ¿Podrían darme más detalles sobre sus vehículos y tarifas?',
        aeropuerto: 'Hola, necesito coordinar un traslado al aeropuerto. ¿Cuáles son sus tarifas y disponibilidad?',
        porhora: 'Hola, me interesa el servicio de transporte por hora. ¿Podrían explicarme cómo funciona y cuáles son las tarifas?',
        equipaje: 'Hola, necesito información sobre el servicio de transporte de equipaje. ¿Qué vehículos utilizan para este servicio?'
    };
    
    // Mapeo de iconos SVG
    const ICONS_SVG = {
        car: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9L18.4 10.2c-.6-.3-1.3-.5-2-.5s-1.4.2-2 .5L8.5 11.1C7.7 11.3 7 12.1 7 13v3c0 .6.4 1 1 1h2m-3-4V9c0-.6.4-1 1-1h4c.6 0 1 .4 1 1v4m-5 5v-3c0-.6.4-1 1-1h4c.6 0 1 .4 1 1v3"/>
              </svg>`,
        building: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                     <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4"/>
                   </svg>`,
        plane: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M2 21l22-9-22-9 11 7v10z"/>
                  <path d="M2 21l11-7"/>
                </svg>`,
        clock: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M12 1v6m0 6v6M4.22 4.22l4.24 4.24m7.08 7.08l4.24 4.24M1 12h6m6 0h6M4.22 19.78l4.24-4.24m7.08-7.08l4.24-4.24"/>
                </svg>`,
        suitcase: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                     <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                     <circle cx="12" cy="7" r="4"/>
                   </svg>`
    };
    
    // Función para cargar configuración desde localStorage
    function loadConfig() {
        try {
            const savedConfig = localStorage.getItem('bl-transport-config');
            if (savedConfig) {
                return JSON.parse(savedConfig);
            }
        } catch (error) {
            console.error('Error al cargar configuración:', error);
        }
        return null;
    }
    
    // Función para actualizar el contenido de la página
    function updatePageContent(config) {
        if (!config) return;
        
        // Actualizar elementos del hero
        const heroTagline = document.querySelector('.hero-tagline');
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        const heroDescription = document.querySelector('.hero-description');
        const heroCTA = document.querySelector('.hero-cta');
        
        if (heroTagline) heroTagline.textContent = config.tagline;
        if (heroTitle) heroTitle.textContent = config.companyName;
        if (heroSubtitle) heroSubtitle.textContent = config.location;
        if (heroDescription) heroDescription.textContent = config.description;
        
        // Actualizar CTA del hero
        if (heroCTA && config.whatsappNumber) {
            const message = encodeURIComponent(`Hola, estoy interesado en sus servicios de transporte. ¿Podrían darme más información?`);
            heroCTA.href = `https://api.whatsapp.com/send?phone=56982167483&text=${message}`;
        }
        
        // Actualizar servicios
        const serviceCards = document.querySelectorAll('.service-card');
        config.services.forEach((service, index) => {
            const card = serviceCards[index];
            if (card) {
                const titleEl = card.querySelector('.service-title');
                const iconEl = card.querySelector('.service-icon');
                const descEl = card.querySelector('.service-description');
                const buttonEl = card.querySelector('.service-cta');
                
                if (titleEl) titleEl.textContent = service.title;
                if (descEl) descEl.textContent = service.description;
                
                // Actualizar icono
                if (iconEl && ICONS_SVG[service.icon]) {
                    iconEl.innerHTML = ICONS_SVG[service.icon];
                }
                
                // Actualizar botón
                if (buttonEl && config.whatsappNumber) {
                    buttonEl.onclick = () => {
                        const message = encodeURIComponent(service.message);
                        const whatsappURL = `https://api.whatsapp.com/send?phone=59${config.whatsappNumber}&text=${message}`;
                        window.open(whatsappURL, '_blank');
                    };
                }
            }
        });
        
        // Actualizar número en el footer
        const contactLink = document.querySelector('a[href*="wa.me"]');
        if (contactLink && config.whatsappNumber) {
            contactLink.href = `https://wa.me/${config.whatsappNumber}`;
            contactLink.textContent = `+56 ${config.whatsappNumber.substring(0, 1)} ${config.whatsappNumber.substring(1, 5)} ${config.whatsappNumber.substring(5)}`;
        }
        
        // Actualizar meta tags
        updateMetaTags(config);
    }
    
    // Función para actualizar meta tags
    function updateMetaTags(config) {
        // Actualizar title
        if (config.companyName) {
            document.title = `${config.companyName} - ${config.location}`;
        }
        
        // Actualizar meta description
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription && config.description) {
            metaDescription.setAttribute('content', config.description);
        }
    }
    
    // Función para verificar actualizaciones
    function checkForUpdates() {
        const config = loadConfig();
        if (config) {
            updatePageContent(config);
        }
    }
    
    // Función para observar cambios en localStorage
    function observeStorageChanges() {
        window.addEventListener('storage', function(e) {
            if (e.key === 'bl-transport-config') {
                checkForUpdates();
            }
        });
        
        // También escuchar cambios en la misma ventana
        setInterval(checkForUpdates, 5000); // Verificar cada 5 segundos
    }
    
    // Función para mostrar notificación de actualización
    function showUpdateNotification() {
        const notification = document.createElement('div');
        notification.className = 'update-notification';
        notification.innerHTML = `
            <div class="update-content">
                <span class="update-icon">🔄</span>
                <span class="update-text">Contenido actualizado</span>
            </div>
        `;
        
        // Estilos para la notificación
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: #198754;
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            z-index: 1001;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Mostrar notificación
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Ocultar notificación
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
    
    // Inicializar cuando el DOM esté listo
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            checkForUpdates();
            observeStorageChanges();
        });
    } else {
        checkForUpdates();
        observeStorageChanges();
    }
    
    // Función para forzar actualización (útil para debugging)
    window.forceUpdate = function() {
        checkForUpdates();
        showUpdateNotification();
    };
    
    // Exponer función global para el panel de administración
    window.updateMainPage = function() {
        checkForUpdates();
    };
    
})();

// Script adicional para el funcionamiento normal de la página
function openWhatsApp(serviceType) {
    // Esta función será reemplazada por la versión actualizada de script.js
    const WHATSAPP_NUMBER = '56982167483';
    const WHATSAPP_MESSAGES = {
        personal: 'Hola, estoy interesado en transporte personal desde Rancagua. ¿Podrían darme más información?',
        ejecutivo: 'Hola, quisiera cotizar un servicio de transporte ejecutivo. ¿Podrían darme más detalles sobre sus vehículos y tarifas?',
        aeropuerto: 'Hola, necesito coordinar un traslado al aeropuerto. ¿Cuáles son sus tarifas y disponibilidad?',
        porhora: 'Hola, me interesa el servicio de transporte por hora. ¿Podrían explicarme cómo funciona y cuáles son las tarifas?',
        equipaje: 'Hola, necesito información sobre el servicio de transporte de equipaje. ¿Qué vehículos utilizan para este servicio?'
    };
    
    const message = WHATSAPP_MESSAGES[serviceType];
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://api.whatsapp.com/send?phone=56982167483&text=${encodedMessage}`;
    window.open(whatsappURL, '_blank');
}