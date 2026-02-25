// Funcionalidad de pestañas para el Editor de Código
function switchTab(tabId) {
    // Remover 'active' de todas las pestañas y contenidos
    document.querySelectorAll('.code-tab').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.code-content').forEach(el => el.classList.remove('active'));
    
    // Añadir 'active' al seleccionado
    event.target.classList.add('active');
    document.getElementById('tab-' + tabId).classList.add('active');
}

// Simulador de botón ejecutar
function ejecutarSimulacion() {
    const btn = document.getElementById('btnEjecutar');
    const msj = document.getElementById('msjEjecucion');
    
    btn.innerHTML = '<i class="fas fa-circle-notch fa-spin text-xs"></i> Ejecutando...';
    msj.classList.add('hidden');
    
    setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-play text-xs"></i> Ejecutar';
        msj.classList.remove('hidden');
    }, 800);
}

// Animaciones GSAP (ScrollTrigger)
document.addEventListener("DOMContentLoaded", (event) => {
    gsap.registerPlugin(ScrollTrigger);
    
    const fadeElements = document.querySelectorAll('.fade-up');
    
    fadeElements.forEach((element) => {
        gsap.to(element, {
            scrollTrigger: {
                trigger: element,
                start: "top 85%", // La animación inicia cuando el elemento está al 85% de la vista
                toggleActions: "play none none none"
            },
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out"
        });
    });
});
