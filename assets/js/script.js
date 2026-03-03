document.addEventListener('DOMContentLoaded', () => {
  // Función utilitaria de scroll suave:
  // Recibe un selector tipo "#seccion", valida que exista y desplaza la ventana
  // restando 80px para no tapar el título con el header sticky.
  const smoothScrollToTarget = (targetId) => {
    if (!targetId || !targetId.startsWith('#')) {
      return;
    }

    const target = document.querySelector(targetId);
    if (!target) {
      return;
    }

    const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 80;
    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
  };

  // Delegación global de clics para soportar navegación suave en:
  // - enlaces con href="#..."
  // - botones con data-target="#..."
  // - botones con href="#..."
  // Esto evita repetir listeners en cada botón/link.
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('a[href^="#"], button[data-target^="#"], button[href^="#"]');
    if (!trigger) {
      return;
    }

    const targetId = trigger.getAttribute('href') || trigger.dataset.target;
    if (!targetId || !targetId.startsWith('#')) {
      return;
    }

    event.preventDefault();
    smoothScrollToTarget(targetId);
  });

  // ===== Carrusel de modelos (sección Models) =====
  // Se obtiene la lista de slides y los botones de navegación.
  const slides = Array.from(document.querySelectorAll('.slide'));
  const nextBtn = document.getElementById('nextSlide');
  const prevBtn = document.getElementById('prevSlide');
  let currentSlide = 0;

  // Activa visualmente el slide indicado y desactiva los demás.
  const setActiveSlide = (index) => {
    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle('active', slideIndex === index);
    });
  };

  // Avanza al siguiente slide en bucle.
  const goNext = () => {
    currentSlide = (currentSlide + 1) % slides.length;
    setActiveSlide(currentSlide);
  };

  // Retrocede al slide anterior en bucle.
  const goPrev = () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    setActiveSlide(currentSlide);
  };

  // Si existen controles y slides, se habilita navegación manual y autoplay.
  if (nextBtn && prevBtn && slides.length > 0) {
    nextBtn.addEventListener('click', goNext);
    prevBtn.addEventListener('click', goPrev);
    setInterval(goNext, 4000);
  }

  // ===== Slider de videos fullscreen =====
  // Referencias de slides de video, controles, índice actual y variables táctiles.
  const videoSlides = Array.from(document.querySelectorAll('.video-slide'));
  const videoNextBtn = document.getElementById('videoNext');
  const videoPrevBtn = document.getElementById('videoPrev');
  let currentVideoSlide = 0;
  let touchStartX = 0;
  let touchEndX = 0;

  // Pausa todos los videos para que solo se reproduzca el activo.
  const pauseAllVideos = () => {
    videoSlides.forEach((slide) => {
      const video = slide.querySelector('video');
      if (video) {
        video.pause();
      }
    });
  };

  // Reproduce el video de la diapositiva activa.
  // Si el navegador bloquea autoplay, se captura el error silenciosamente.
  const playActiveVideo = () => {
    const activeSlide = videoSlides[currentVideoSlide];
    if (!activeSlide) {
      return;
    }

    const activeVideo = activeSlide.querySelector('video');
    if (activeVideo) {
      const playPromise = activeVideo.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    }
  };

  // Cambia el slide activo del slider de videos:
  // 1) actualiza clase active
  // 2) pausa videos
  // 3) reproduce solo el actual
  const setActiveVideoSlide = (index) => {
    videoSlides.forEach((slide, slideIndex) => {
      slide.classList.toggle('active', slideIndex === index);
    });
    pauseAllVideos();
    playActiveVideo();
  };

  // Navega al siguiente video en bucle.
  const goToNextVideo = () => {
    currentVideoSlide = (currentVideoSlide + 1) % videoSlides.length;
    setActiveVideoSlide(currentVideoSlide);
  };

  // Navega al video anterior en bucle.
  const goToPrevVideo = () => {
    currentVideoSlide = (currentVideoSlide - 1 + videoSlides.length) % videoSlides.length;
    setActiveVideoSlide(currentVideoSlide);
  };

  // Inicializa el slider de videos si hay contenido:
  // - muestra primer slide
  // - configura botones prev/next
  // - activa autoplay
  // - habilita gesto swipe en móvil
  if (videoSlides.length > 0) {
    setActiveVideoSlide(currentVideoSlide);

    if (videoNextBtn && videoPrevBtn) {
      videoNextBtn.addEventListener('click', goToNextVideo);
      videoPrevBtn.addEventListener('click', goToPrevVideo);
    }

    setInterval(goToNextVideo, 6500);

    const videoSlider = document.querySelector('.video-slider');
    if (videoSlider) {
      // Guarda posición inicial del dedo al tocar.
      videoSlider.addEventListener('touchstart', (event) => {
        touchStartX = event.changedTouches[0].screenX;
      });

      // Calcula el desplazamiento horizontal al soltar el dedo.
      // Si supera el umbral, dispara navegación izquierda/derecha.
      videoSlider.addEventListener('touchend', (event) => {
        touchEndX = event.changedTouches[0].screenX;
        const delta = touchEndX - touchStartX;
        if (Math.abs(delta) < 45) {
          return;
        }

        if (delta < 0) {
          goToNextVideo();
        } else {
          goToPrevVideo();
        }
      });
    }
  }

  // ===== Efecto parallax del hero =====
  // Referencia del fondo y bandera para evitar recalcular en exceso.
  const parallaxBg = document.querySelector('.parallax-bg');
  let ticking = false;

  // Ajusta la traslación vertical del fondo según el scroll.
  const updateParallax = () => {
    const offset = window.pageYOffset;
    if (parallaxBg) {
      parallaxBg.style.transform = `translateY(${offset * 0.35}px)`;
    }
    ticking = false;
  };

  // Optimiza el parallax usando requestAnimationFrame.
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  });

  // ===== Reloj en header =====
  // Se toman referencias del reloj y botones de formato 12h/24h.
  const clockMain = document.getElementById('reloj');
  const formatButtons = document.querySelectorAll('.format-btn');
  let currentFormat = clockMain ? clockMain.dataset.format || '24' : '24';
  const clockEndpoint = clockMain ? clockMain.dataset.endpoint || 'clock.php' : 'clock.php';

  // Pinta la hora recibida en el elemento principal del reloj.
  const updateClockUI = (time) => {
    if (clockMain) {
      clockMain.textContent = time;
    }
  };

  // Sincroniza estado visual (clase active) de los botones de formato.
  const updateFormatButtons = () => {
    formatButtons.forEach((button) => {
      button.classList.toggle('active', button.dataset.format === currentFormat);
    });
  };

  // Consulta al endpoint PHP para obtener la hora actual según formato.
  // Se usa cache: no-store para evitar valores desactualizados.
  const fetchClock = async () => {
    try {
      const response = await fetch(`${clockEndpoint}?format=${currentFormat}`, { cache: 'no-store' });
      if (!response.ok) {
        return;
      }

      const data = await response.json();
      if (data && data.time) {
        updateClockUI(data.time);
      }
    } catch (error) {
      console.error('No se pudo actualizar el reloj.', error);
    }
  };

  // Cuando el usuario cambia formato, se actualiza UI y se refresca hora.
  formatButtons.forEach((button) => {
    button.addEventListener('click', () => {
      currentFormat = button.dataset.format || '24';
      updateFormatButtons();
      fetchClock();
    });
  });

  // Inicialización final del reloj al cargar:
  // 1) pinta estado de botones
  // 2) trae hora inmediata
  // 3) refresca cada segundo
  updateFormatButtons();
  fetchClock();
  setInterval(fetchClock, 1000);

  // ===== Modal de modelos premium =====
  // Mapa centralizado de contenido y rutas. Si cambia un nombre de archivo,
  // solo ajusta los strings de este objeto.
  const MODELS = {
    ferrari: {
      name: 'Ferrari',
      folder: 'ferrari',
      fondo: 'ferrariFondo.jpg',
      modal: 'ferrariModal.jpg',
      subtitle: 'High-performance import',
      description:
        'Configuración premium pensada para vitrina de alto nivel. Diseño agresivo, perfil aerodinámico y presencia visual contundente para showroom.'
    },
    lamborghini: {
      name: 'Lamborghini',
      folder: 'lambo',
      fondo: 'lamboFondo.jpg',
      modal: 'lamboModal.jpg',
      subtitle: 'High-performance import',
      description:
        'Líneas extremas y carácter radical para una experiencia inmersiva. Pensado para exhibición premium con enfoque en lujo y performance.'
    },
    aston: {
      name: 'Aston Martin',
      folder: 'aston',
      fondo: 'astonFondo.jpg',
      modal: 'astonModal.jpg',
      subtitle: 'High-performance import',
      description:
        'Estética elegante con ADN deportivo, ideal para un entorno de galería automotriz de lujo. Acabados premium y presencia refinada.'
    }
  };

  const base = 'assets/img/';
  const modelButtons = Array.from(document.querySelectorAll('.model-card[data-model]'));
  const modal = document.getElementById('modelModal');
  const modalCloseBtn = document.getElementById('modelModalClose');
  const modalTitle = document.getElementById('modelModalTitle');
  const modalSubtitle = document.getElementById('modelModalSubtitle');
  const modalDescription = document.getElementById('modelModalDescription');
  const modalImage = document.getElementById('modelModalImage');
  let lastFocusedCard = null;

  // Configura miniaturas de las cards desde el mapa para mantener una sola fuente de verdad.
  modelButtons.forEach((button) => {
    const modelKey = button.dataset.model;
    const model = MODELS[modelKey];
    if (!model) {
      return;
    }

    const thumb = button.querySelector('.image-slot img');
    if (thumb) {
      thumb.src = `${base}${model.folder}/${model.fondo}`;
      thumb.alt = `${model.name} vista fondo`;
    }
  });

  const renderModalContent = (modelKey) => {
    const model = MODELS[modelKey];
    if (!model || !modalTitle || !modalSubtitle || !modalDescription || !modalImage) {
      return;
    }

    const modalSrc = `${base}${model.folder}/${model.modal}`;
    modalTitle.textContent = model.name;
    modalSubtitle.textContent = model.subtitle;
    modalDescription.textContent = model.description;
    modalImage.src = modalSrc;
    modalImage.alt = `${model.name} imagen principal`;
  };

  const closeModal = () => {
    if (!modal || !modal.classList.contains('is-open')) {
      return;
    }

    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');

    if (lastFocusedCard) {
      lastFocusedCard.focus();
    }
  };

  const openModal = (modelKey, trigger) => {
    if (!modal || !modalCloseBtn) {
      return;
    }

    renderModalContent(modelKey);
    lastFocusedCard = trigger;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    modalCloseBtn.focus();
  };

  modelButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const modelKey = button.dataset.model;
      if (!modelKey || !MODELS[modelKey]) {
        return;
      }
      openModal(modelKey, button);
    });
  });

  if (modal && modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (event) => {
      if (event.target.closest('[data-close-modal="true"]')) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }
});
