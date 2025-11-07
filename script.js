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

// Función para abrir WhatsApp con mensaje específico
function openWhatsApp(serviceType) {
    const message = WHATSAPP_MESSAGES[serviceType];
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodedMessage}`;
    window.open(whatsappURL, '_blank');
}

// Configuración del tema
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Función para obtener el tema guardado
function getSavedTheme() {
    return localStorage.getItem('theme') || 'light';
}

// Función para aplicar el tema
function applyTheme(theme) {
    body.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
}

// Función para alternar el tema
function toggleTheme() {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
}

// Inicializar tema
function initTheme() {
    const savedTheme = getSavedTheme();
    applyTheme(savedTheme);
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar tema
    initTheme();
    
    // Toggle de tema
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Smooth scrolling para enlaces de navegación
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Animaciones de scroll para elementos
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar elementos para animaciones
    const animatedElements = document.querySelectorAll('.service-card, .contact-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Header con efecto de scroll
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Agregar sombra al header cuando se hace scroll
        if (scrollTop > 10) {
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = 'none';
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Funcionalidad adicional para el botón de contacto principal
    const heroCTA = document.querySelector('.hero-cta');
    if (heroCTA) {
        // Agregar evento de click para analytics (si se necesita)
        heroCTA.addEventListener('click', function() {
            // Aquí se puede agregar código para tracking si es necesario
            console.log('Contacto principal clickeado');
        });
    }
    
    // Validación y mejora de accesibilidad
    const serviceButtons = document.querySelectorAll('.service-cta');
    serviceButtons.forEach((button, index) => {
        // Agregar atributos de accesibilidad
        button.setAttribute('aria-label', `Contactar por WhatsApp para ${button.closest('.service-card').querySelector('.service-title').textContent}`);
        
        // Mejorar feedback visual
        button.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = 'scale(1)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Función para copiar número de WhatsApp al portapapeles
    function copyWhatsAppNumber() {
        const number = '+56 9 8216 7483';
        if (navigator.clipboard) {
            navigator.clipboard.writeText(number).then(() => {
                showNotification('Número copiado al portapapeles');
            });
        }
    }
    
    // Función para mostrar notificaciones
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--success);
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
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
    
    // Mejorar la experiencia en dispositivos móviles
    if (window.innerWidth <= 768) {
        // Optimizaciones específicas para móvil
        const style = document.createElement('style');
        style.textContent = `
            @media (hover: none) {
                .service-card:hover {
                    transform: none;
                }
                
                .service-card:hover::before {
                    transform: scaleX(0);
                }
                
                .contact-item:hover {
                    transform: none;
                }
            }
        `;
        document.head.appendChild(style);
    }
});

// Función para manejar errores de carga
window.addEventListener('error', function(e) {
    console.error('Error en la página:', e.error);
});

// Función para precargar recursos críticos
function preloadCriticalResources() {
    // Precargar fuentes
    const fontPreload1 = document.createElement('link');
    fontPreload1.rel = 'preload';
    fontPreload1.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@400;600;700&display=swap';
    fontPreload1.as = 'style';
    
    // Precargar favicon
    const faviconPreload = document.createElement('link');
    faviconPreload.rel = 'preload';
    faviconPreload.href = 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\'%3E%3Ccircle cx=\'12\' cy=\'12\' r=\'10\' fill=\'%232C5AA0\'/%3E%3Ctext x=\'12\' y=\'16\' text-anchor=\'middle\' fill=\'white\' font-size=\'8\' font-family=\'Arial\'%3EB%26L%3C/text%3E%3C/svg%3E';
    faviconPreload.as = 'image';
    
    document.head.appendChild(fontPreload1);
    document.head.appendChild(faviconPreload);
}

// Ejecutar precarga de recursos críticos
preloadCriticalResources();

// Service Worker para cache (opcional, si se necesita PWA)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Aquí se puede registrar un service worker si se desea funcionalidad offline
        console.log('Service Worker disponible para futuras implementaciones');
    });
}