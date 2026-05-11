document.addEventListener('DOMContentLoaded', function () {
  const cards = document.querySelectorAll('.programming__card');
  const skills = document.querySelectorAll('.programming__skill');

  // Animación de entrada suave para las tarjetas
  const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -30px 0px'
  };

  const cardObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry, index) {
      if (entry.isIntersecting) {
        setTimeout(function () {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 80);
      }
    });
  }, observerOptions);

  // Inicializar las tarjetas con animación de entrada
  cards.forEach(function (card) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(1.5rem)';
    card.style.transition = 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    cardObserver.observe(card);
  });

  // Animación para las habilidades
  const skillObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry, index) {
      if (entry.isIntersecting) {
        setTimeout(function () {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'scale(1) translateY(0)';
        }, index * 40);
      }
    });
  }, observerOptions);

  skills.forEach(function (skill) {
    skill.style.opacity = '0';
    skill.style.transform = 'scale(0.9) translateY(1rem)';
    skill.style.transition = 'opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1), transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    skillObserver.observe(skill);
  });

  // Mejorar la interacción con las tarjetas
  cards.forEach(function (card) {
    card.addEventListener('mouseenter', function () {
      this.style.transform = 'translateY(-0.3rem)';
    });

    card.addEventListener('mouseleave', function () {
      this.style.transform = 'translateY(0)';
    });

    // Mejora de accesibilidad
    card.setAttribute('tabindex', '0');
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        this.click();
      }
    });
  });

  // Feedback visual para las habilidades
  skills.forEach(function (skill) {
    skill.addEventListener('mouseenter', function () {
      this.style.background = 'rgba(255, 255, 255, 0.25)';
    });

    skill.addEventListener('mouseleave', function () {
      this.style.background = 'rgba(255, 255, 255, 0.15)';
    });
  });
});








// ----------------------------- Lightbox --------------------------------------------


$(document).ready(function () {
  const imgElements = document.querySelectorAll('.img');

  imgElements.forEach(function (imgElement) {
    imgElement.addEventListener('click', function () {
      const overlay = document.createElement('div');
      overlay.className = 'overlay';
      document.body.appendChild(overlay);

      const lightbox = document.createElement('div');
      lightbox.className = 'lightbox';

      const clonedImg = imgElement.cloneNode(true);
      lightbox.appendChild(clonedImg);

      const closeButton = document.createElement('button');
      closeButton.textContent = 'X';
      closeButton.className = 'close-button';
      closeButton.addEventListener('click', function () {
        overlay.classList.remove('active');
        lightbox.classList.remove('active');
        setTimeout(function () {
          document.body.removeChild(overlay);
          document.body.removeChild(lightbox);
        }, 300);
      });
      lightbox.appendChild(closeButton);

      document.body.appendChild(lightbox);

      setTimeout(function () {
        overlay.classList.add('active');
        lightbox.classList.add('active');
      }, 50);
    });
  });
});