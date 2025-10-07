// Estructura de proyectos (Mantenida del código anterior)
const proyectos = [
  {
    id: 1,
    titulo: "Sustain ARQ",
    imagen: "assets/image/sustain.png",
    descripcion: "Aplicación AR sobre arquitectura renovable en México.",
    empresa: "Esencia",
    entregables: [
      {
        nombre: "Biblioteca Vasconcelos",
        principal: "assets/renders/sustain/biblioteca/bi.png",
        renders: [
          "assets/renders/sustain/biblioteca/bi1.png",
          "assets/renders/sustain/biblioteca/bi2.png",
          "assets/renders/sustain/biblioteca/bi3.png",
          "assets/renders/sustain/biblioteca/bi4.png"
        ]
      }
    ]
  },
  {
    id: 2,
    titulo: "VR FireGuard",
    imagen: "assets/image/vrfire.png",
    descripcion: "Aplicación VR sobre control de incendios.",
    empresa: "Esencia",
    entregables: [
      {
        nombre: "Cambion de Bomberos",
        principal: "assets/renders/VR/carro/carro.png",
        renders: [
          "assets/renders/VR/carro/carro1.png",
          "assets/renders/VR/carro/carro2.png"
        ]
      },
      {
        nombre: "Estación de Bomberos",
        principal: "assets/renders/VR/estacion/m1.png",
        renders: [
          "assets/renders/VR/estacion/m2.png",
          "assets/renders/VR/estacion/m3.png",
          "assets/renders/VR/estacion/m5.png"
        ]
      },
      {
        nombre: "Herramientas",
        principal: "assets/renders/VR/herramientas/mechero.png",
        renders: [
          "assets/renders/VR/herramientas/hacha.png",
          "assets/renders/VR/herramientas/hacha1.png",
          "assets/renders/VR/herramientas/machete.png",
          "assets/renders/VR/herramientas/machete1.png",
          "assets/renders/VR/herramientas/mechero.png",
          "assets/renders/VR/herramientas/mechero1.png",
          "assets/renders/VR/herramientas/motosierra.png",
          "assets/renders/VR/herramientas/motosierra1.png"
        ]
      }
    ]
  },
  {
    id: 3,
    titulo: "Ecosynergy",
    imagen: "assets/image/ecosy.png",
    descripcion: "Aplicación interactiva 3D sobre energías renovables.",
    empresa: "Dinimiza",
    entregables: [
      {
        nombre: "Escenario",
        principal: "assets/renders/ecosy/escenario/es.png",
        renders: [
          "assets/renders/ecosy/escenario/es1.png",
          "assets/renders/ecosy/escenario/es1.png",
          "assets/renders/ecosy/escenario/es3.png",
          "assets/renders/ecosy/escenario/es4.png"
        ]
      },
      {
        nombre: "Turbiana Eólica",
        principal: "assets/renders/ecosy/eolica/E.png",
        renders: [
          "assets/renders/ecosy/eolica/E1.png",
          "assets/renders/ecosy/eolica/E2.png"
        ]
      },
      {
        nombre: "Modelo Hombre",
        principal: "assets/renders/ecosy/hombre/h1.png",
        renders: [
          "assets/renders/ecosy/hombre/h2.png",
          "assets/renders/ecosy/hombre/h3.png",
          "assets/renders/ecosy/hombre/h4.png"
        ]
      },
      {
        nombre: "Modelo Mujer",
        principal: "assets/renders/ecosy/mujer/mu.png",
        renders: [
          "assets/renders/ecosy/mujer/mu1.png",
          "assets/renders/ecosy/mujer/mu2.png",
          "assets/renders/ecosy/mujer/mu3.png"
        ]
      }
    ]
  },
  {
    id: 4,
    titulo: "Antonio Valdes",
    imagen: "assets/image/av.png",
    descripcion: "Proyectos Propios.",
    empresa: "AV",
    entregables: [
       {
        nombre: "Cancha de Volleyball",
        principal: "assets/renders/av/cancha/c.png",
        renders: [
          "assets/renders/av/cancha/c1.png",
          "assets/renders/av/cancha/c2.png",
          "assets/renders/av/cancha/c3.png",
          "assets/renders/av/cancha/c4.png"
        ]
      },
       {
        nombre: "Habitacion",
        principal: "assets/renders/av/habitacion/h1.png",
        renders: [
          "assets/renders/av/habitacion/h2.png",
          "assets/renders/av/habitacion/h3.png",
          "assets/renders/av/habitacion/h4.png",
          "assets/renders/av/habitacion/h5.png"
        ]
      },
      {
        nombre: "Alien",
        principal: "assets/renders/av/alien/A.png",
        renders: [
          "assets/renders/av/alien/A1.png",
          "assets/renders/av/alien/A2.png",
          "assets/renders/av/alien/A3.png", 
          "assets/renders/av/alien/A4.png"
        ]
      },
      {
        nombre: "Maestro",
        principal: "assets/renders/av/Maestro/m.png",
        renders: [
         "assets/renders/av/Maestro/m1.png",
         "assets/renders/av/Maestro/m2.png",
          "assets/renders/av/Maestro/m3.png",
          "assets/renders/av/Maestro/m4.png"
        ]
      },
      {
        nombre: "Quimico",
        principal: "assets/renders/av/quimico/q.png",
        renders: [
          "assets/renders/av/quimico/q1.png",
          "assets/renders/av/quimico/q2.png",
          "assets/renders/av/quimico/q3.png",
          "assets/renders/av/quimico/q4.png"
        ]
      }
    ]
  }
];

// Elementos del modal de imagen ampliada
const fullImageModal = document.getElementById('imagen-ampliada-modal');
const fullImageView = document.getElementById('full-img-view');
const closeFullImg = fullImageModal ? fullImageModal.querySelector('.close-full-img') : null;

// ===============================================
// FUNCIÓN PARA AMPLIAR IMAGEN (NUEVA)
// ===============================================
function mostrarImagenAmpliada(src) {
    if (fullImageModal && fullImageView) {
        fullImageView.src = src;
        fullImageModal.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Evita scroll en el body
    }
}

// Cierre del modal de imagen ampliada
if (closeFullImg) {
    closeFullImg.onclick = () => {
        fullImageModal.style.display = 'none';
        document.body.style.overflow = '';
    };
}
if (fullImageModal) {
    fullImageModal.onclick = (e) => {
        // Cierra si se hace clic en el fondo oscuro
        if (e.target.id === 'imagen-ampliada-modal') {
            fullImageModal.style.display = 'none';
            document.body.style.overflow = '';
        }
    };
}


// ===============================================
// LÓGICA DE FONDO DEL HERO (NUEVA)
// ===============================================
document.addEventListener('DOMContentLoaded', () => {
    const heroSection = document.querySelector('.hero');
    const bgImagesAttr = heroSection.getAttribute('data-bg-images');
    // Separa las rutas por coma y elimina espacios
    const bgImages = bgImagesAttr ? bgImagesAttr.split(',').map(s => s.trim()) : [];
    let currentBgIndex = 0;

    function updateHeroBackground() {
        if (bgImages.length === 0) return;

        const imageUrl = bgImages[currentBgIndex];

        // Establecer la imagen a través de una variable CSS en el estilo del elemento
        // El CSS se encarga de difuminarla y poner la opacidad
        heroSection.style.setProperty('--hero-background-image', `url('${imageUrl}')`);

        // Mover al siguiente índice
        currentBgIndex = (currentBgIndex + 1) % bgImages.length;
    }

    // Iniciar el fondo y configurar la rotación cada 6 segundos
    if (bgImages.length > 0) {
        updateHeroBackground(); 
        if (bgImages.length > 1) {
            setInterval(updateHeroBackground, 6000); // Rota cada 6 segundos
        }
    }
});


// ===============================================
// LÓGICA DE GALERÍA Y MODAL
// ===============================================
const galeria = document.getElementById('galeria');

// Cargar proyectos en la galería
proyectos.forEach((proyecto, idx) => {
  const div = document.createElement('div');
  div.className = 'proyecto';
  div.innerHTML = `
    <img src="${proyecto.imagen}" alt="${proyecto.titulo}">
    <div class="info">
      <h3>${proyecto.titulo}</h3>
      <p>${proyecto.descripcion}</p>
      <p style="font-weight:600; color:var(--color-accent); margin-top:0.5rem;">${proyecto.empresa}</p>
    </div>
  `;
  div.addEventListener('click', () => mostrarModal(idx));
  galeria.appendChild(div);
});

// Crear modal para previsualización de todos los proyectos
function crearModal() {
  const modal = document.createElement('div');
  modal.id = 'modal-proyectos';
  modal.style.display = 'none';
  modal.innerHTML = `
    <div class="modal-overlay"></div>
    <div class="modal-content">
      <span class="modal-close">&times;</span>
      <h2>Proyectos Realizados</h2>
      <div class="modal-galeria"></div>
      <div class="modal-preview"></div>
      <div class="modal-entregables"></div>
    </div>
  `;
  document.body.appendChild(modal);

  // Cerrar modal
  modal.querySelector('.modal-close').onclick = () => {
    modal.style.display = 'none';
    document.body.style.overflow = '';
  };
  modal.querySelector('.modal-overlay').onclick = () => {
    modal.style.display = 'none';
    document.body.style.overflow = '';
  };
}
crearModal();

function mostrarModal(selectedIdx) {
  const modal = document.getElementById('modal-proyectos');
  const galeriaModal = modal.querySelector('.modal-galeria');
  const preview = modal.querySelector('.modal-preview');
  const entregablesDiv = modal.querySelector('.modal-entregables');
  galeriaModal.innerHTML = '';
  preview.innerHTML = '';
  entregablesDiv.innerHTML = '';

  proyectos.forEach((proyecto, idx) => {
    const thumb = document.createElement('img');
    thumb.src = proyecto.imagen;
    thumb.alt = proyecto.titulo;
    thumb.className = 'modal-thumb';
    if (idx === selectedIdx) thumb.classList.add('selected');
    thumb.onclick = () => mostrarPreview(idx);
    galeriaModal.appendChild(thumb);
  });

  function mostrarPreview(idx) {
    const proyecto = proyectos[idx];
    
    // Actualizar la selección de miniaturas
    modal.querySelectorAll('.modal-thumb').forEach((t, i) => {
        t.classList.toggle('selected', i === idx);
    });

    preview.innerHTML = `
      <div class="preview-float">
        <img src="${proyecto.imagen}" alt="${proyecto.titulo}">
        <div class="info">
          <h3>${proyecto.titulo}</h3>
          <p>${proyecto.descripcion}</p>
          <p style="font-weight:600; color:var(--color-accent); margin-top:0.5rem;">${proyecto.empresa}</p>
        </div>
      </div>
    `;

    // Mostrar entregables (imágenes principales)
    entregablesDiv.innerHTML = `
      <h3 style="text-align:center; margin:1.5rem 0 1rem 0; color:#2a3a4e;">Entregables del Proyecto</h3>
      <div class="entregables-list">
        ${proyecto.entregables.map((entregable, i) => `
          <div class="entregable-item" data-idx="${i}">
            <span>${entregable.nombre}</span>
            <img src="${entregable.principal}" alt="${entregable.nombre}" class="entregable-portada">
          </div>
        `).join('')}
      </div>
      <div class="entregable-ampliado-container" style="display:none;justify-content:center;align-items:center;">
        <div class="entregable-ampliado-bg"></div>
        <div class="entregable-ampliado">
          <span class="cerrar-ampliado">&times;</span>
          <div class="ampliado-contenido"></div>
          <div class="renders-list"></div>
        </div>
      </div>
    `;

    // Ampliar entregable al hacer click en portada
    const items = entregablesDiv.querySelectorAll('.entregable-item');
    const ampliadoContainer = entregablesDiv.querySelector('.entregable-ampliado-container');
    const ampliadoContenido = entregablesDiv.querySelector('.ampliado-contenido');
    const rendersList = entregablesDiv.querySelector('.renders-list');
    const cerrarAmpliado = entregablesDiv.querySelector('.cerrar-ampliado');
    const ampliadoBg = entregablesDiv.querySelector('.entregable-ampliado-bg');

    items.forEach((item, i) => {
      item.onclick = () => {
        items.forEach(el => el.classList.remove('selected'));
        item.classList.add('selected');
        
        const entregable = proyectos[idx].entregables[i];

        // Mostrar ampliado
        ampliadoContainer.style.display = 'flex';
        ampliadoContenido.innerHTML = `
          <img src="${entregable.principal}" alt="${entregable.nombre}" class="render-principal" style="width:400px;height:400px;object-fit:contain;background:#f6fbff;border-radius:18px;box-shadow:0 4px 24px #b3cfff88;cursor:pointer;">
          <div style="margin-top:1rem;font-weight:700;color:#2a3a4e;font-size:1.3rem;text-align:center;">${entregable.nombre}</div>
        `;
        
        // Evento para ampliar la imagen principal del entregable (NUEVO)
        ampliadoContenido.querySelector('.render-principal').onclick = () => mostrarImagenAmpliada(entregable.principal);


        // Mostrar renders del entregable debajo
        if (entregable.renders && entregable.renders.length > 0) {
          rendersList.innerHTML = `
            <div style="margin-top:1.5rem;display:flex;gap:1.5rem;flex-wrap:wrap;justify-content:center;">
              ${entregable.renders.map(r =>
                `<div style="display:flex;flex-direction:column;align-items:center;">
                  <img src="${r}" alt="Render" class="render-thumb" data-src="${r}" style="width:140px;height:140px;object-fit:cover;background:#f6fbff;border-radius:12px;box-shadow:0 2px 12px #b3cfff44;">
                </div>`
              ).join('')}
            </div>
          `;
          
          // Evento para ampliar CADA render (miniaturas) (NUEVO)
          rendersList.querySelectorAll('.render-thumb').forEach(thumb => {
              thumb.onclick = (e) => {
                  e.stopPropagation();
                  mostrarImagenAmpliada(thumb.getAttribute('data-src'));
              };
          });

        } else {
          rendersList.innerHTML = '';
        }
      };
    });

    // Cerrar ampliado (solo de entregable, no la de pantalla completa)
    if (cerrarAmpliado && ampliadoContainer) {
      cerrarAmpliado.onclick = () => {
        ampliadoContainer.style.display = 'none';
        items.forEach(el => el.classList.remove('selected'));
      };
    }
    if (ampliadoBg && ampliadoContainer) {
      ampliadoBg.onclick = (e) => {
        if (e.target.classList.contains('entregable-ampliado-bg')) {
            ampliadoContainer.style.display = 'none';
            items.forEach(el => el.classList.remove('selected'));
        }
      };
    }
  }

  mostrarPreview(selectedIdx);

  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}