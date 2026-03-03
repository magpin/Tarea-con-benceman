<?php
// Configuración inicial del reloj en servidor para mostrar una hora inmediata
// antes de que JavaScript comience a refrescarla en tiempo real.
$timezone = 'America/Bogota';
date_default_timezone_set($timezone);
$defaultFormat = '24';
$horaInicial = date('H:i:s');
?>
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>High-End Cars Collection</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/styles.css" />
</head>
<body>
  <!-- Header principal: marca del sitio + reloj en vivo + navegación -->
  <header class="site-header">
    <div class="top-bar">
      <h1 class="brand">High-End Cars Collection</h1>
      <!-- Widget del reloj: etiqueta, selector de formato y hora actual -->
      <div class="clock-widget" aria-live="polite">
        <span class="clock-label">Hora actual</span>
        <div class="clock-controls" role="group" aria-label="Formato de reloj">
          <button class="format-btn active" data-format="24">24H</button>
          <button class="format-btn" data-format="12">12H</button>
        </div>
        <!-- data-endpoint define la ruta del API que consulta script.js -->
        <div id="reloj" class="reloj" data-format="<?php echo $defaultFormat; ?>" data-endpoint="api/clock.php"><?php echo $horaInicial; ?></div>
      </div>
    </div>

    <!-- Menú de navegación con anclas internas -->
    <nav class="navbar">
      <a href="#home">Home</a>
      <a href="#models">Models</a>
      <a href="#videos">Videos</a>
      <a href="#contacto">Contacto</a>
    </nav>
  </header>

  <main>
    <!-- Sección hero con fondo parallax -->
    <section id="home" class="hero parallax-section">
      <div class="parallax-bg"></div>

      <div id="videos" class="hero-video-wrap" aria-label="Slider de videos">
        <div class="video-slider" aria-label="Slider de videos en pantalla completa">
          <button class="video-nav prev" id="videoPrev" aria-label="Video anterior">&#10094;</button>
          <div class="video-slider-track" id="videoSliderTrack">
            <article class="video-slide active" data-index="0">
              <video class="video-media" autoplay muted loop playsinline>
                <source src="assets/video/ferrariMiami.mp4" type="video/mp4" />
                Tu navegador no soporta video.
              </video>
            </article>
            <article class="video-slide" data-index="1">
              <video class="video-media" autoplay muted loop playsinline>
                <source src="assets/video/frenoFerrari.mp4" type="video/mp4" />
                Tu navegador no soporta video.
              </video>
            </article>
            <article class="video-slide" data-index="2">
              <video class="video-media" autoplay muted loop playsinline>
                <source src="assets/video/mclaren.mp4" type="video/mp4" />
                Tu navegador no soporta video.
              </video>
            </article>
            <article class="video-slide" data-index="3">
              <video class="video-media" autoplay muted loop playsinline>
                <source src="assets/video/mclaren.mp4" type="video/mp4" />
                Tu navegador no soporta video.
              </video>
            </article>
            <article class="video-slide" data-index="4">
              <video class="video-media" autoplay muted loop playsinline>
                <source src="assets/video/astonVideo.mp4" type="video/mp4" />
                Tu navegador no soporta video.
              </video>
            </article>
          </div>
          <button class="video-nav next" id="videoNext" aria-label="Siguiente video">&#10095;</button>
        </div>
      </div>

      <div class="hero-content">
        <h2>Lujo, potencia y diseño en una sola colección</h2>
        <p>Explora una selección premium de Ferraris, Lamborghinis y Aston Martins.</p>
      </div>
    </section>

    <!-- Sección de modelos con tarjetas -->
    <section id="models" class="section models-section">
      <h2>Models</h2>

      <div class="models-grid">
        <button class="model-card" data-model="ferrari" aria-haspopup="dialog">
          <div class="image-slot">
            <img src="assets/img/ferrari/ferrariFondo.jpg" alt="Ferrari vista fondo" loading="lazy" />
          </div>
          <h3>Ferrari</h3>
        </button>
        <button class="model-card" data-model="lamborghini" aria-haspopup="dialog">
          <div class="image-slot">
            <img src="assets/img/lambo/lamboFondo.jpg" alt="Lamborghini vista fondo" loading="lazy" />
          </div>
          <h3>Lamborghini</h3>
        </button>
        <button class="model-card" data-model="aston" aria-haspopup="dialog">
          <div class="image-slot">
            <img src="assets/img/aston/astonFondo.jpg" alt="Aston Martin vista fondo" loading="lazy" />
          </div>
          <h3>Aston Martin</h3>
        </button>
      </div>

      <div class="model-modal" id="modelModal" aria-hidden="true">
        <div class="model-modal__overlay" data-close-modal="true"></div>
        <div class="model-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="modelModalTitle">
          <button class="model-modal__close" id="modelModalClose" aria-label="Cerrar modal">&times;</button>

          <div class="model-modal__media-wrap">
            <img id="modelModalImage" class="model-modal__image" src="" alt="" />
            <span class="model-modal__badge">Imported • Premium</span>
          </div>

          <div class="model-modal__content">
            <p class="model-modal__subtitle" id="modelModalSubtitle"></p>
            <h3 class="model-modal__title" id="modelModalTitle"></h3>
            <p class="model-modal__description" id="modelModalDescription"></p>
            <div class="model-modal__actions">
              <a href="#" class="model-modal__btn model-modal__btn--primary">Solicitar asesoría</a>
              <a href="#" class="model-modal__btn model-modal__btn--ghost">Ver inventario</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sección de contacto -->
    <section id="contacto" class="section contact-section">
      <h2>Contacto</h2>
      <p>Contacto premium disponible para eventos, alianzas y exhibiciones de lujo.</p>
    </section>
  </main>

  <footer class="site-footer">
    <p>&copy; <?php echo date('Y'); ?> High-End Cars Collection. Todos los derechos reservados.</p>
  </footer>

  <!-- Lógica de interacción: scroll suave, carruseles, parallax y reloj -->
  <script src="assets/js/script.js"></script>
</body>
</html>
