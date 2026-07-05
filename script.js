// ============ ANIMACIÓN DE NÚMEROS EN VIVO ============
function animateNumber(element, target) {
    let current = parseInt(element.textContent.replace(/[^0-9]/g, '')) || 0;
    let increment = Math.ceil((target - current) / 20);
    
    let counter = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(counter);
        }
        element.textContent = current.toLocaleString();
    }, 50);
}

// ============ ACTUALIZAR ESTADÍSTICAS EN VIVO ============
function actualizarEstadisticas() {
    const usuariosEl = document.getElementById('usuarios-activos');
    const apuestasEl = document.getElementById('apuestas-hoy');
    
    setInterval(() => {
        const usuarios = Math.floor(Math.random() * 5000) + 12800;
        const apuestas = (Math.random() * 1.2 + 2.1).toFixed(1);
        
        animateNumber(usuariosEl, usuarios);
        apuestasEl.textContent = `$${apuestas}M`;
    }, 15000);
}

// ============ SIMULAR API DE APUESTAS CON DATOS MÁS REALISTAS ============
const apuestasData = [
    {
        id: 1,
        liga: "La Liga",
        estado: "en-vivo",
        equipo1: { nombre: "Real Madrid", emoji: "👑", puntuacion: 2 },
        equipo2: { nombre: "Barcelona", emoji: "🔵", puntuacion: 1 },
        cuotas: { gana1: 1.85, empate: 3.40, gana2: 4.50 },
        hora: "En vivo - Minuto 67",
        minuto: 67
    },
    {
        id: 2,
        liga: "Premier League",
        estado: "en-vivo",
        equipo1: { nombre: "Manchester United", emoji: "🔴", puntuacion: 0 },
        equipo2: { nombre: "Liverpool", emoji: "🔴", puntuacion: 1 },
        cuotas: { gana1: 3.20, empate: 3.10, gana2: 2.45 },
        hora: "En vivo - Minuto 45",
        minuto: 45
    },
    {
        id: 3,
        liga: "Serie A",
        estado: "proximo",
        equipo1: { nombre: "Juventus", emoji: "⚪", puntuacion: 0 },
        equipo2: { nombre: "Inter", emoji: "🔵", puntuacion: 0 },
        cuotas: { gana1: 2.10, empate: 3.50, gana2: 3.80 },
        hora: "Hoy a las 20:45",
        minuto: 0
    },
    {
        id: 4,
        liga: "Bundesliga",
        estado: "proximo",
        equipo1: { nombre: "Bayern Munich", emoji: "🔴", puntuacion: 0 },
        equipo2: { nombre: "Borussia Dortmund", emoji: "💛", puntuacion: 0 },
        cuotas: { gana1: 1.75, empate: 3.60, gana2: 5.50 },
        hora: "Mañana a las 15:30",
        minuto: 0
    },
    {
        id: 5,
        liga: "Ligue 1",
        estado: "proximo",
        equipo1: { nombre: "PSG", emoji: "🔴", puntuacion: 0 },
        equipo2: { nombre: "Marseille", emoji: "⚪", puntuacion: 0 },
        cuotas: { gana1: 1.50, empate: 4.00, gana2: 7.00 },
        hora: "Mañana a las 21:00",
        minuto: 0
    },
    {
        id: 6,
        liga: "La Liga",
        estado: "proximo",
        equipo1: { nombre: "Atlético Madrid", emoji: "🔴", puntuacion: 0 },
        equipo2: { nombre: "Villarreal", emoji: "💛", puntuacion: 0 },
        cuotas: { gana1: 2.05, empate: 3.40, gana2: 3.90 },
        hora: "Pasado mañana a las 18:00",
        minuto: 0
    }
];

const pronosticosData = [
    {
        id: 1,
        experto: "Carlos López",
        especializacion: "Analista La Liga",
        prediccion: "Real Madrid vs Barcelona: Victoria para el Real Madrid. El equipo blanco juega en casa y tiene mejor forma actual.",
        confianza: 78,
        avatarInicial: "CL"
    },
    {
        id: 2,
        experto: "James Mitchell",
        especializacion: "Experto Premier League",
        prediccion: "Manchester United vs Liverpool: Empate probable. Ambos equipos están en forma similar y se espera un juego cerrado.",
        confianza: 65,
        avatarInicial: "JM"
    },
    {
        id: 3,
        experto: "Marco Rossi",
        especializacion: "Especialista Serie A",
        prediccion: "Juventus vs Inter: Victoria del Inter. Tienen mejor rendimiento en forma y línea defensiva más sólida.",
        confianza: 72,
        avatarInicial: "MR"
    },
    {
        id: 4,
        experto: "Hans Mueller",
        especializacion: "Analista Bundesliga",
        prediccion: "Bayern Munich vs Borussia: Bayern gana. Dominio histórico en el clásico alemán y mejor rendimiento.",
        confianza: 81,
        avatarInicial: "HM"
    },
    {
        id: 5,
        experto: "Sophie Bernard",
        especializacion: "Experta Ligue 1",
        prediccion: "PSG vs Marseille: PSG dominará. Tienen plantilla más fuerte y juegan en casa con ventaja.",
        confianza: 75,
        avatarInicial: "SB"
    },
    {
        id: 6,
        experto: "Diego Martínez",
        especializacion: "Analista Españolista",
        prediccion: "Atlético Madrid vs Villarreal: Atlético ganará. Mejor historial en enfrentamientos directos.",
        confianza: 68,
        avatarInicial: "DM"
    }
];

// ============ CARGAR APUESTAS CON ANIMACIONES ============
function cargarApuestas() {
    const container = document.getElementById('apuestas-container');
    container.innerHTML = '';

    apuestasData.forEach((apuesta, index) => {
        const card = document.createElement('div');
        card.className = 'apuesta-card';
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.innerHTML = `
            <div class="apuesta-header">
                <span class="apuesta-liga">${apuesta.liga}</span>
                <span class="apuesta-estado ${apuesta.estado}">${apuesta.estado === 'en-vivo' ? '🔴 EN VIVO' : '⏰ PRÓXIMO'}</span>
            </div>

            <div class="apuesta-equipos">
                <div class="equipo">
                    <div class="equipo-logo">${apuesta.equipo1.emoji}</div>
                    <div class="equipo-nombre">${apuesta.equipo1.nombre}</div>
                    <div class="equipo-puntuacion">${apuesta.equipo1.puntuacion}</div>
                </div>
                <div class="vs">vs</div>
                <div class="equipo">
                    <div class="equipo-logo">${apuesta.equipo2.emoji}</div>
                    <div class="equipo-nombre">${apuesta.equipo2.nombre}</div>
                    <div class="equipo-puntuacion">${apuesta.equipo2.puntuacion}</div>
                </div>
            </div>

            <div class="apuesta-cuotas">
                <div class="cuota" onclick="seleccionarCuota('${apuesta.equipo1.nombre}', ${apuesta.cuotas.gana1})">
                    <div class="cuota-label">Gana 1</div>
                    <div class="cuota-valor">${apuesta.cuotas.gana1}</div>
                </div>
                <div class="cuota" onclick="seleccionarCuota('Empate', ${apuesta.cuotas.empate})">
                    <div class="cuota-label">Empate</div>
                    <div class="cuota-valor">${apuesta.cuotas.empate}</div>
                </div>
                <div class="cuota" onclick="seleccionarCuota('${apuesta.equipo2.nombre}', ${apuesta.cuotas.gana2})">
                    <div class="cuota-label">Gana 2</div>
                    <div class="cuota-valor">${apuesta.cuotas.gana2}</div>
                </div>
            </div>

            <div class="apuesta-hora">${apuesta.hora}</div>
        `;

        container.appendChild(card);
    });
}

// ============ CARGAR PRONÓSTICOS CON ANIMACIONES ============
function cargarPronosticos() {
    const container = document.getElementById('pronosticos-container');
    container.innerHTML = '';

    pronosticosData.forEach((pronostico, index) => {
        const card = document.createElement('div');
        card.className = 'pronostico-card';
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.innerHTML = `
            <div class="pronostico-experto">
                <div class="avatar">${pronostico.avatarInicial}</div>
                <div class="experto-info">
                    <h4>${pronostico.experto}</h4>
                    <p>${pronostico.especializacion}</p>
                </div>
            </div>

            <div class="pronostico-texto">
                ${pronostico.prediccion}
            </div>

            <div class="pronostico-confianza">
                <span class="confianza-label">Confianza</span>
                <span class="confianza-porcentaje">${pronostico.confianza}%</span>
            </div>
        `;

        container.appendChild(card);
    });
}

// ============ SELECCIONAR CUOTA CON NOTIFICACIÓN ============
function seleccionarCuota(equipo, cuota) {
    mostrarNotificacion(`Has seleccionado: ${equipo} con cuota ${cuota}`, 'success');
    setTimeout(() => {
        document.getElementById('pago').scrollIntoView({ behavior: 'smooth' });
    }, 500);
}

// ============ NOTIFICACIONES ============
function mostrarNotificacion(mensaje, tipo = 'info') {
    const notif = document.createElement('div');
    notif.className = `notificacion notif-${tipo}`;
    notif.innerHTML = `
        <i class="fas fa-${tipo === 'success' ? 'check-circle' : 'info-circle'}"></i>
        ${mensaje}
    `;
    document.body.appendChild(notif);
    
    setTimeout(() => notif.classList.add('show'), 10);
    setTimeout(() => {
        notif.classList.remove('show');
        setTimeout(() => notif.remove(), 300);
    }, 3000);
}

// ============ EFECTO SCROLL ANIMADO ============
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

// ============ MANEJAR FORMULARIO DE PAGO MEJORADO ============
document.getElementById('payment-form')?.addEventListener('submit', function(e) {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const monto = document.getElementById('monto').value;
    const tarjeta = document.getElementById('tarjeta').value;
    const titular = document.getElementById('titular').value;
    const expiracion = document.getElementById('expiracion').value;
    const cvv = document.getElementById('cvv').value;

    // Validar formato básico
    if (!/^\d{16}$/.test(tarjeta.replace(/\s/g, ''))) {
        mostrarNotificacion('Por favor, ingresa un número de tarjeta válido (16 dígitos)', 'error');
        return;
    }

    if (!/^\d{2}\/\d{2}$/.test(expiracion)) {
        mostrarNotificacion('Por favor, ingresa la fecha en formato MM/AA', 'error');
        return;
    }

    if (!/^\d{3,4}$/.test(cvv)) {
        mostrarNotificacion('Por favor, ingresa un CVV válido (3-4 dígitos)', 'error');
        return;
    }

    if (monto < 10) {
        mostrarNotificacion('El monto mínimo de depósito es $10', 'error');
        return;
    }

    // Simular procesamiento de pago
    const boton = document.querySelector('.btn-pagar');
    boton.disabled = true;
    boton.textContent = '⏳ Procesando...';

    setTimeout(() => {
        mostrarNotificacion(`¡Pago de $${monto} procesado exitosamente!`, 'success');
        
        // Reset del formulario
        document.getElementById('payment-form').reset();
        boton.disabled = false;
        boton.textContent = 'REALIZAR DEPÓSITO';
        
        // Actualizar estadísticas
        const apuestasEl = document.getElementById('apuestas-hoy');
        let apuestasActual = parseFloat(apuestasEl.textContent.replace('$', '').replace('M', ''));
        let nuevasApuestas = (apuestasActual + (monto / 1000000)).toFixed(1);
        apuestasEl.textContent = `$${nuevasApuestas}M`;
    }, 2000);
});

// ============ FORMATEAR NÚMERO DE TARJETA ============
document.getElementById('tarjeta')?.addEventListener('input', function(e) {
    let valor = e.target.value.replace(/\s/g, '');
    let formateado = valor.replace(/(\d{4})/g, '$1 ').trim();
    e.target.value = formateado;
});

// ============ FORMATEAR FECHA DE EXPIRACIÓN ============
document.getElementById('expiracion')?.addEventListener('input', function(e) {
    let valor = e.target.value.replace(/\D/g, '');
    if (valor.length >= 2) {
        valor = valor.slice(0, 2) + '/' + valor.slice(2, 4);
    }
    e.target.value = valor;
});

// ============ SOLO NÚMEROS PARA CVV ============
document.getElementById('cvv')?.addEventListener('input', function(e) {
    e.target.value = e.target.value.replace(/\D/g, '');
});

// ============ ACTUALIZAR APUESTAS EN VIVO CADA 10 SEGUNDOS ============
function actualizarApuestasEnVivo() {
    setInterval(() => {
        apuestasData.forEach(apuesta => {
            if (apuesta.estado === 'en-vivo' && apuesta.minuto < 90) {
                apuesta.minuto += Math.floor(Math.random() * 5) + 1;
                apuesta.hora = `En vivo - Minuto ${apuesta.minuto}`;
                
                // Cambiar puntuación aleatoriamente
                if (Math.random() > 0.92) {
                    if (Math.random() > 0.5) {
                        apuesta.equipo1.puntuacion += 1;
                    } else {
                        apuesta.equipo2.puntuacion += 1;
                    }
                }
            }
        });
        cargarApuestas();
    }, 10000);
}

// ============ EFECTO BOTÓN LOGIN ============
document.querySelector('.btn-login')?.addEventListener('click', function() {
    mostrarNotificacion('Redirigiendo a inicio de sesión...', 'info');
});

// ============ INICIALIZAR PÁGINA ============
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎰 BetSoc7 - Sistema de Apuestas Premium Cargado');
    
    cargarApuestas();
    cargarPronosticos();
    actualizarApuestasEnVivo();
    actualizarEstadisticas();
    
    // Agregar animación a todas las secciones
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'all 0.8s ease-out';
    });

    // Smooth scroll en navegación
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});

// ============ EFECTO PARALLAX ============
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const elements = document.querySelectorAll('.liga-button');
    elements.forEach((el, index) => {
        el.style.transform = `translateY(${scrollY * 0.05 * (index % 2 === 0 ? 1 : -1)}px)`;
    });
});
