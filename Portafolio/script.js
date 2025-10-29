// Manejo del botón "Ver más"
document.querySelectorAll('.toggle-details').forEach(button => {
  button.addEventListener('click', function() {
    const card = this.closest('.card');
    const details = card.querySelector('.details');

    // Ocultar otros detalles
    document.querySelectorAll('.details').forEach(d => {
      if (d !== details) d.style.display = 'none';
    });

    // Alternar visibilidad
    if (details.style.display === 'block') {
      details.style.display = 'none';
    } else {
      details.style.display = 'block';
    }
  });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 100,
        behavior: 'smooth'
      });
    }
  });
});

// Abrir imágenes en modal al hacer clic
document.querySelectorAll('.project-image-box img').forEach(img => {
  img.addEventListener('click', function() {
    const modal = document.createElement('div');
    modal.style.position = 'fixed';
    modal.style.top = '0';
    modal.style.left = '0';
    modal.style.width = '100%';
    modal.style.height = '100%';
    modal.style.backgroundColor = 'rgba(0,0,0,0.9)';
    modal.style.display = 'flex';
    modal.style.justifyContent = 'center';
    modal.style.alignItems = 'center';
    modal.style.zIndex = '1000';

    const enlargedImg = document.createElement('img');
    enlargedImg.src = this.src;
    enlargedImg.style.maxWidth = '90%';
    enlargedImg.style.maxHeight = '90%';
    enlargedImg.style.borderRadius = '12px';
    enlargedImg.style.boxShadow = '0 0 30px rgba(255,255,255,0.5)';

    modal.appendChild(enlargedImg);

    // Cerrar al hacer clic fuera
    modal.addEventListener('click', function(e) {
      if (e.target === modal) {
        document.body.removeChild(modal);
      }
    });

    document.body.appendChild(modal);
  });
});