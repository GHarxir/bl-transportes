// Configuración y datos por defecto
const DEFAULT_CONFIG = {
    companyName: 'B&L TRANSPORTES',
    tagline: 'Transporte confiable y profesional',
    location: 'Rancagua y Alrededores',
    description: 'Ofrecemos servicios de transporte personal con vehículos modernos y conductores profesionales. Disponemos de diferentes modalidades para satisfacer todas sus necesidades.',
    whatsappNumber: '56982167483',
    services: [
        {
            id: 1,
            title: 'Transporte Personal',
            icon: 'car',
            description: 'Ideal para trayectos dentro de Rancagua y alrededores. Servicio puntual y confiable para sus necesidades diarias.',
            message: 'Hola, estoy interesado en transporte personal desde Rancagua. ¿Podrían darme más información?'
        },
        {
            id: 2,
            title: 'Transporte Ejecutivo',
            icon: 'building',
            description: 'Servicio premium para ejecutivos y empresarios. Vehículos de alta gama con máxima comodidad y discreción.',
            message: 'Hola, quisiera cotizar un servicio de transporte ejecutivo. ¿Podrían darme más detalles sobre sus vehículos y tarifas?'
        },
        {
            id: 3,
            title: 'Traslados al Aeropuerto',
            icon: 'plane',
            description: 'Servicio especializado para vuelos nacionales e internacionales. Puntualidad garantizada para su viaje.',
            message: 'Hola, necesito coordinar un traslado al aeropuerto. ¿Cuáles son sus tarifas y disponibilidad?'
        },
        {
            id: 4,
            title: 'Servicios por Hora',
            icon: 'clock',
            description: 'Flexibilidad total para su agenda. Perfecto para reuniones, citas médicas o eventos durante el día.',
            message: 'Hola, me interesa el servicio de transporte por hora. ¿Podrían explicarme cómo funciona y cuáles son las tarifas?'
        },
        {
            id: 5,
            title: 'Transporte de Equipaje',
            icon: 'suitcase',
            description: 'Servicio especializado para el traslado de equipaje y bultos grandes de forma segura y confiable.',
            message: 'Hola, necesito información sobre el servicio de transporte de equipaje. ¿Qué vehículos utilizan para este servicio?'
        }
    ]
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

// Variables globales
let currentConfig = {};
let hasUnsavedChanges = false;

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    loadConfig();
    populateForm();
    setupEventListeners();
    showNotification('Panel de administración cargado correctamente', 'success');
});

// Cargar configuración desde localStorage
function loadConfig() {
    const savedConfig = localStorage.getItem('bl-transport-config');
    if (savedConfig) {
        try {
            currentConfig = JSON.parse(savedConfig);
        } catch (error) {
            console.error('Error al cargar configuración:', error);
            currentConfig = { ...DEFAULT_CONFIG };
        }
    } else {
        currentConfig = { ...DEFAULT_CONFIG };
    }
}

// Poblar formulario con datos actuales
function populateForm() {
    // Configuración general
    document.getElementById('companyName').value = currentConfig.companyName;
    document.getElementById('tagline').value = currentConfig.tagline;
    document.getElementById('location').value = currentConfig.location;
    document.getElementById('description').value = currentConfig.description;
    document.getElementById('whatsappNumber').value = currentConfig.whatsappNumber;
    
    // Servicios
    currentConfig.services.forEach((service, index) => {
        const serviceNum = index + 1;
        document.getElementById(`service${serviceNum}Title`).value = service.title;
        document.getElementById(`service${serviceNum}Icon`).value = service.icon;
        document.getElementById(`service${serviceNum}Description`).value = service.description;
        document.getElementById(`service${serviceNum}Message`).value = service.message;
    });
}

// Configurar event listeners
function setupEventListeners() {
    // Detectar cambios en formularios
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', markAsChanged);
        input.addEventListener('change', markAsChanged);
    });
    
    // Teclado shortcuts
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case 's':
                    e.preventDefault();
                    saveAllChanges();
                    break;
                case 'e':
                    e.preventDefault();
                    exportData();
                    break;
            }
        }
    });
    
    // Detectar antes de salir de la página
    window.addEventListener('beforeunload', function(e) {
        if (hasUnsavedChanges) {
            e.preventDefault();
            e.returnValue = '¿Estás seguro de que quieres salir? Hay cambios sin guardar.';
        }
    });
}

// Marcar como cambiado
function markAsChanged() {
    hasUnsavedChanges = true;
    document.title = 'Panel de Administración - *B&L TRANSPORTES*';
}

// Recopilar datos del formulario
function collectFormData() {
    const config = {
        companyName: document.getElementById('companyName').value.trim(),
        tagline: document.getElementById('tagline').value.trim(),
        location: document.getElementById('location').value.trim(),
        description: document.getElementById('description').value.trim(),
        whatsappNumber: document.getElementById('whatsappNumber').value.replace(/\D/g, ''), // Solo números
        services: []
    };
    
    // Validar número de WhatsApp
    if (config.whatsappNumber.length < 8) {
        throw new Error('El número de WhatsApp debe tener al menos 8 dígitos');
    }
    
    // Recopilar servicios
    for (let i = 1; i <= 5; i++) {
        const service = {
            id: i,
            title: document.getElementById(`service${i}Title`).value.trim(),
            icon: document.getElementById(`service${i}Icon`).value.trim() || 'car',
            description: document.getElementById(`service${i}Description`).value.trim(),
            message: document.getElementById(`service${i}Message`).value.trim()
        };
        
        if (!service.title || !service.description || !service.message) {
            throw new Error(`Complete todos los campos del servicio ${i}`);
        }
        
        config.services.push(service);
    }
    
    return config;
}

// Guardar todos los cambios
function saveAllChanges() {
    try {
        const config = collectFormData();
        localStorage.setItem('bl-transport-config', JSON.stringify(config));
        currentConfig = config;
        hasUnsavedChanges = false;
        document.title = 'Panel de Administración - B&L TRANSPORTES';
        showNotification('Cambios guardados correctamente', 'success');
    } catch (error) {
        showNotification(error.message, 'error');
    }
}

// Vista previa de cambios
function previewChanges() {
    try {
        const config = collectFormData();
        const changes = generateChangesList(config, currentConfig);
        displayPreview(changes);
    } catch (error) {
        showNotification(error.message, 'error');
    }
}

// Generar lista de cambios
function generateChangesList(newConfig, oldConfig) {
    const changes = [];
    
    if (newConfig.companyName !== oldConfig.companyName) {
        changes.push(`Nombre de empresa: "${oldConfig.companyName}" → "${newConfig.companyName}"`);
    }
    
    if (newConfig.tagline !== oldConfig.tagline) {
        changes.push(`Tagline: "${oldConfig.tagline}" → "${newConfig.tagline}"`);
    }
    
    if (newConfig.location !== oldConfig.location) {
        changes.push(`Ubicación: "${oldConfig.location}" → "${newConfig.location}"`);
    }
    
    if (newConfig.whatsappNumber !== oldConfig.whatsappNumber) {
        changes.push(`Número WhatsApp: "${oldConfig.whatsappNumber}" → "${newConfig.whatsappNumber}"`);
    }
    
    if (newConfig.description !== oldConfig.description) {
        changes.push('Descripción principal modificada');
    }
    
    newConfig.services.forEach((newService, index) => {
        const oldService = oldConfig.services[index];
        if (oldService) {
            if (newService.title !== oldService.title) {
                changes.push(`Servicio ${index + 1}: Título "${oldService.title}" → "${newService.title}"`);
            }
            if (newService.description !== oldService.description) {
                changes.push(`Servicio ${index + 1}: Descripción modificada`);
            }
            if (newService.message !== oldService.message) {
                changes.push(`Servicio ${index + 1}: Mensaje de WhatsApp modificado`);
            }
        }
    });
    
    return changes;
}

// Mostrar vista previa
function displayPreview(changes) {
    const modal = document.getElementById('previewModal');
    const changesList = document.getElementById('changesList');
    
    if (changes.length === 0) {
        changesList.innerHTML = '<li>No hay cambios pendientes</li>';
    } else {
        changesList.innerHTML = changes.map(change => `<li>${change}</li>`).join('');
    }
    
    modal.classList.add('active');
}

// Cerrar vista previa
function closePreview() {
    document.getElementById('previewModal').classList.remove('active');
}

// Aplicar y cerrar vista previa
function applyAndClosePreview() {
    saveAllChanges();
    closePreview();
    // Abrir página principal en nueva pestaña
    window.open('index.html', '_blank');
}

// Exportar configuración
function exportData() {
    try {
        const config = collectFormData();
        const dataStr = JSON.stringify(config, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `bl-transport-config-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
        showNotification('Configuración exportada correctamente', 'success');
    } catch (error) {
        showNotification(error.message, 'error');
    }
}

// Importar configuración
function importData() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const config = JSON.parse(e.target.result);
                    
                    // Validar estructura básica
                    if (!config.companyName || !config.services || !Array.isArray(config.services)) {
                        throw new Error('Archivo de configuración inválido');
                    }
                    
                    // Actualizar formulario
                    currentConfig = { ...DEFAULT_CONFIG, ...config };
                    populateForm();
                    hasUnsavedChanges = true;
                    document.title = 'Panel de Administración - *B&L TRANSPORTES*';
                    
                    showNotification('Configuración importada correctamente', 'success');
                } catch (error) {
                    showNotification('Error al importar configuración: ' + error.message, 'error');
                }
            };
            reader.readAsText(file);
        }
    };
    
    input.click();
}

// Restablecer a valores por defecto
function resetToDefaults() {
    if (confirm('¿Estás seguro de que quieres restablecer todos los valores por defecto? Esta acción no se puede deshacer.')) {
        currentConfig = { ...DEFAULT_CONFIG };
        populateForm();
        hasUnsavedChanges = true;
        document.title = 'Panel de Administración - *B&L TRANSPORTES*';
        showNotification('Valores restablecidos a la configuración por defecto', 'success');
    }
}

// Limpiar todos los datos
function clearAllData() {
    if (confirm('¿Estás seguro de que quieres eliminar toda la configuración guardada? Esta acción no se puede deshacer.')) {
        localStorage.removeItem('bl-transport-config');
        currentConfig = { ...DEFAULT_CONFIG };
        populateForm();
        hasUnsavedChanges = true;
        document.title = 'Panel de Administración - *B&L TRANSPORTES*';
        showNotification('Configuración limpiada. Utilice la función "Restablecer Valores" para cargar la configuración por defecto.', 'success');
    }
}

// Mostrar notificaciones
function showNotification(message, type = 'success') {
    const toast = document.getElementById('toast');
    const messageEl = toast.querySelector('.toast-message');
    const iconEl = toast.querySelector('.toast-icon');
    
    messageEl.textContent = message;
    
    // Configurar colores según el tipo
    const colors = {
        success: { bg: '#198754', icon: '✓' },
        error: { bg: '#DC3545', icon: '✕' },
        warning: { bg: '#FFC107', icon: '⚠' },
        info: { bg: '#0DCAF0', icon: 'ℹ' }
    };
    
    const color = colors[type] || colors.success;
    toast.style.background = color.bg;
    iconEl.textContent = color.icon;
    
    // Mostrar toast
    toast.classList.add('show');
    
    // Ocultar después de 4 segundos
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

// Funciones de utilidad
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Auto-guardar cada 30 segundos (opcional)
const autoSave = debounce(() => {
    if (hasUnsavedChanges) {
        try {
            const config = collectFormData();
            localStorage.setItem('bl-transport-config-auto', JSON.stringify(config));
        } catch (error) {
            console.error('Error en auto-guardado:', error);
        }
    }
}, 30000);

// Configurar auto-guardado
setInterval(autoSave, 30000);

// Función para validar formato de número de WhatsApp
function validateWhatsAppNumber(number) {
    const cleanNumber = number.replace(/\D/g, '');
    
    if (cleanNumber.length < 8) {
        return { valid: false, message: 'El número debe tener al menos 8 dígitos' };
    }
    
    if (cleanNumber.length > 15) {
        return { valid: false, message: 'El número no puede tener más de 15 dígitos' };
    }
    
    return { valid: true, message: 'Número válido' };
}

// Función para formatear número de WhatsApp
function formatWhatsAppNumber(number) {
    const cleanNumber = number.replace(/\D/g, '');
    if (cleanNumber.startsWith('56')) {
        return cleanNumber; // Número chileno con código
    } else if (cleanNumber.startsWith('9') && cleanNumber.length === 9) {
        return '569' + cleanNumber; // Agregar código de país
    } else {
        return cleanNumber;
    }
}

// Eventos de cambio específicos para validación
document.addEventListener('DOMContentLoaded', function() {
    const whatsappInput = document.getElementById('whatsappNumber');
    
    if (whatsappInput) {
        whatsappInput.addEventListener('input', function() {
            const validation = validateWhatsAppNumber(this.value);
            
            // Mostrar feedback visual
            if (!validation.valid) {
                this.style.borderColor = '#DC3545';
                this.setAttribute('title', validation.message);
            } else {
                this.style.borderColor = '#198754';
                this.setAttribute('title', 'Número válido');
            }
        });
    }
});

// Función para sincronizar cambios con la página principal
function syncWithMainPage() {
    // Esta función se puede llamar desde la página principal
    // para verificar si hay actualizaciones disponibles
    const autoSaveConfig = localStorage.getItem('bl-transport-config-auto');
    if (autoSaveConfig) {
        try {
            const config = JSON.parse(autoSaveConfig);
            return config;
        } catch (error) {
            console.error('Error al leer auto-guardado:', error);
            return null;
        }
    }
    return null;
}

// Exponer funciones globales necesarias
window.blTransport = {
    saveConfig: saveAllChanges,
    exportConfig: exportData,
    importConfig: importData,
    getConfig: () => currentConfig,
    hasChanges: () => hasUnsavedChanges,
    sync: syncWithMainPage
};