/* ==========================================================================
   CONECTA EMPLEO — Lógica multipágina (index.html, oferta.html, recomendadas.html, asistente.html)
   Código modular en español con soporte completo WCAG 2.2 AA y sin dependencias externas.
   ========================================================================== */

'use strict';

/* ==========================================================================
   1. DATOS DE EJEMPLO EN ARRAYS DE JAVASCRIPT (Sin APIs reales)
   ========================================================================== */

// Resúmenes alternativos para oferta.html ("Volver a intentar")
const RESUMENES_OFERTA_IA = [
  [
    'Ayudarás a ordenar datos y crear reportes para tomar decisiones en proyectos mineros.',
    'Trabajarás en modalidad híbrida en Lima con horario flexible para estudiantes.',
    'Recibirás subvención de S/ 1 200 y acompañamiento de un analista senior.'
  ],
  [
    'Tu rol principal será limpiar bases en Excel y SQL para armar paneles en Power BI.',
    'Es una práctica preprofesional guiada ideal para últimos ciclos o recién egresados.',
    'Tienes 5 días antes del cierre de la convocatoria.'
  ],
  [
    'Apoyarás al equipo de analítica de Grupo Andino S.A.C. convirtiendo datos operativos en indicadores claros.',
    'Combina trabajo remoto y presencial en Lima con mentoría continua.'
  ]
];

// Catálogo de ofertas recomendadas para recomendadas.html (5 ofertas)
const OFERTAS_RECOMENDADAS = [
  {
    id: 'of-1',
    cargo: 'Ejecutivo Senior de Cuentas',
    empresa: 'Grupo AJE',
    sueldo: 7500,
    modalidad: 'Híbrido',
    ubicacion: 'Lima',
    fechaOrden: 2,
    recomendacionOrden: 2,
    requisitosCumplidos: 3,
    requisitosTotales: 5,
    razonIA: 'Por tu experiencia en ventas B2B y tu sueldo esperado.',
    requisitoFaltante: '',
    beneficios: 'Seguro EPS al 100 %, bono anual por metas',
    crecimiento: 'Línea de carrera hacia Jefatura Regional en 18 meses'
  },
  {
    id: 'of-2',
    cargo: 'Jefe de Ventas B2B',
    empresa: 'Comercial Nativa',
    sueldo: 9000,
    modalidad: 'Remoto',
    ubicacion: 'Lima',
    fechaOrden: 1,
    recomendacionOrden: 1,
    requisitosCumplidos: 4,
    requisitosTotales: 5,
    razonIA: 'Por tu experiencia en ventas B2B y tu sueldo esperado.',
    requisitoFaltante: 'Te falta 1 requisito indispensable: inglés avanzado',
    beneficios: 'Trabajo 100 % remoto, bono trimestral, vales de alimentación',
    crecimiento: 'Dirección comercial de cuentas corporativas'
  },
  {
    id: 'of-3',
    cargo: 'Gerente de Cuentas Clave',
    empresa: 'Tradi S.A.',
    sueldo: 8500,
    modalidad: 'Híbrido',
    ubicacion: 'Lima',
    fechaOrden: 3,
    recomendacionOrden: 3,
    requisitosCumplidos: 5,
    requisitosTotales: 5,
    razonIA: 'Cumples el 100 % de requisitos técnicos y liderazgo comercial.',
    requisitoFaltante: '',
    beneficios: 'Seguro EPS familiar, movilidad, capacitación ejecutiva',
    crecimiento: 'Gerencia de Unidad de Negocio'
  },
  {
    id: 'of-4',
    cargo: 'Líder de Desarrollo de Negocios B2B',
    empresa: 'Andes Cloud Perú',
    sueldo: 8000,
    modalidad: 'Remoto',
    ubicacion: 'Arequipa',
    fechaOrden: 4,
    recomendacionOrden: 4,
    requisitosCumplidos: 4,
    requisitosTotales: 5,
    razonIA: 'Por tu historial cerrando contratos empresariales y gestión de CRM.',
    requisitoFaltante: '',
    beneficios: 'Horario flexible, presupuesto anual para certificaciones',
    crecimiento: 'Expansión de cartera en Latinoamérica'
  },
  {
    id: 'of-5',
    cargo: 'Especialista Senior de Alianzas Estratégicas',
    empresa: 'Sur Logística Corporativa',
    sueldo: 6800,
    modalidad: 'Presencial',
    ubicacion: 'Trujillo',
    fechaOrden: 5,
    recomendacionOrden: 5,
    requisitosCumplidos: 4,
    requisitosTotales: 5,
    razonIA: 'Por tu experiencia negociando acuerdos comerciales de largo plazo.',
    requisitoFaltante: '',
    beneficios: 'Utilidades de ley, seguro oncológico, bono por desempeño',
    crecimiento: 'Subgerencia Comercial Zona Norte'
  }
];

// Estado de "Mis postulaciones" en recomendadas.html
const POSTULACIONES_USUARIO = [
  { id: 'post-1', puesto: 'Consultor Comercial B2B · Pacífico Tech', estado: 'Enviada', icono: '📨' },
  { id: 'post-2', puesto: 'Ejecutivo Senior · Grupo AJE', estado: 'En revisión', icono: '🔎' },
  { id: 'post-3', puesto: 'Key Account Manager · Red Sur', estado: 'Entrevista programada', icono: '📅' }
];

// Base de conocimiento por palabras clave para asistente.html
const PERFILES_ASISTENTE = [
  {
    claves: ['atención al cliente', 'atencion al cliente', 'soporte', 'call center', 'cliente'],
    confirmacion: 'Entendí que tienes experiencia en atención al cliente y quieres explorar otros sectores. ¿Es correcto?',
    sectores: [
      {
        id: 'sec-cs',
        titulo: 'Customer Success en tecnología · 78 % de afinidad',
        tienes: ['Comunicación empática', 'Resolución de problemas', 'Gestión de incidencias'],
        falta: ['Manejo básico de CRM (HubSpot o Salesforce)', 'Métricas de retención (NPS)'],
        ruta: ['1. Curso gratuito de fundamentos de Customer Success (4 h)', '2. Taller práctico de CRM HubSpot (3 h)', '3. Simulación de caso de retención con mentor']
      },
      {
        id: 'sec-banca',
        titulo: 'Ejecutivo de experiencia en banca · 70 % de afinidad',
        tienes: ['Trato directo con usuarios', 'Manejo de objeciones', 'Orientación a resultados'],
        falta: ['Normativa financiera básica', 'Productos digitales bancarios'],
        ruta: ['1. Introducción al ecosistema financiero peruano (3 h)', '2. Seguridad y atención omnicanal (2 h)', '3. Revisión de CV enfocado en logros']
      }
    ]
  },
  {
    claves: ['ventas', 'comercial', 'vendedor', 'negocios'],
    confirmacion: 'Entendí que tienes experiencia en ventas y buscas trasladar tus habilidades a un nuevo sector. ¿Es correcto?',
    sectores: [
      {
        id: 'sec-sdr',
        titulo: 'Sales Development Representative (SaaS) · 82 % de afinidad',
        tienes: ['Negociación y cierre', 'Prospección activa', 'Escucha consultiva'],
        falta: ['Herramientas de prospección digital', 'Venta consultiva de software'],
        ruta: ['1. Fundamentos de ventas B2B tecnológicas (5 h)', '2. Uso de LinkedIn Sales Navigator (2 h)', '3. Entrevista simulada con líder comercial']
      },
      {
        id: 'sec-edtech',
        titulo: 'Asesor de alianzas en EdTech · 74 % de afinidad',
        tienes: ['Relacionamiento con clientes', 'Presentación de propuestas'],
        falta: ['Indicadores de capacitación corporativa'],
        ruta: ['1. Tendencias de aprendizaje digital en empresas (3 h)', '2. Diseño de propuestas de valor (3 h)']
      }
    ]
  },
  {
    claves: ['docente', 'profesor', 'enseñanza', 'educación', 'educacion', 'clases'],
    confirmacion: 'Entendí que tienes experiencia como docente y deseas explorar roles en otros sectores. ¿Es correcto?',
    sectores: [
      {
        id: 'sec-id',
        titulo: 'Diseñador instruccional corporativo · 80 % de afinidad',
        tienes: ['Planificación pedagógica', 'Comunicación clara', 'Evaluación de aprendizajes'],
        falta: ['Herramientas de autoría e-learning', 'Diseño de cursos asíncronos'],
        ruta: ['1. Diseño instruccional para empresas (5 h)', '2. Creación de contenidos interactivos (4 h)', '3. Portafolio de unidad modelo']
      },
      {
        id: 'sec-cap',
        titulo: 'Especialista de capacitación y talento · 73 % de afinidad',
        tienes: ['Facilitación de grupos', 'Empatía y seguimiento'],
        falta: ['Indicadores de Recursos Humanos'],
        ruta: ['1. Gestión de capacitación laboral (4 h)', '2. Talleres de habilidades blandas (3 h)']
      }
    ]
  },
  {
    claves: ['contabilidad', 'contador', 'finanzas', 'tributación', 'facturación'],
    confirmacion: 'Entendí que tienes experiencia en contabilidad y quieres dar el salto a áreas afines. ¿Es correcto?',
    sectores: [
      {
        id: 'sec-bi-fin',
        titulo: 'Analista de control de gestión y datos · 79 % de afinidad',
        tienes: ['Rigor numérico', 'Análisis de estados financieros', 'Excel avanzado'],
        falta: ['Visualización en Power BI', 'Modelado de presupuestos'],
        ruta: ['1. Power BI aplicado a finanzas (6 h)', '2. Indicadores clave de gestión (3 h)', '3. Caso práctico de tablero financiero']
      },
      {
        id: 'sec-fintech',
        titulo: 'Especialista de operaciones en Fintech · 72 % de afinidad',
        tienes: ['Conciliaciones y auditoría', 'Cumplimiento normativo'],
        falta: ['Flujos de medios de pago digitales'],
        ruta: ['1. Operación de billeteras y pasarelas de pago (3 h)', '2. Prevención de fraude operativo (3 h)']
      }
    ]
  }
];

const HISTORIAL_CONVERSACIONES = [
  {
    titulo: 'Opciones fuera de ventas',
    mensajes: [
      { autor: 'usuario', texto: 'Trabajo 5 años en atención al cliente y quiero probarme en otras áreas.' },
      { autor: 'asistente', texto: 'Entendí que tienes experiencia en atención al cliente y quieres explorar otros sectores. ¿Es correcto?' }
    ],
    perfilIndex: 0
  },
  {
    titulo: 'Habilidades transferibles',
    mensajes: [
      { autor: 'usuario', texto: 'Soy docente de secundaria y busco oportunidades en empresas.' },
      { autor: 'asistente', texto: 'Entendí que tienes experiencia como docente y deseas explorar roles en otros sectores. ¿Es correcto?' }
    ],
    perfilIndex: 2
  },
  {
    titulo: 'Mi experiencia laboral',
    mensajes: [
      { autor: 'usuario', texto: 'Llevo 3 años en contabilidad y me interesa el análisis de datos.' },
      { autor: 'asistente', texto: 'Entendí que tienes experiencia en contabilidad y quieres dar el salto a áreas afines. ¿Es correcto?' }
    ],
    perfilIndex: 3
  }
];

/* ==========================================================================
   2. ESTADO GLOBAL DE LA APLICACIÓN
   ========================================================================== */
const estadoApp = {
  indiceResumenIA: 0,
  temporizadorIA: null,
  filtros: {
    salarioMinimo: 6000,
    modalidades: new Set(['Remoto', 'Híbrido', 'Presencial']),
    ubicacion: 'Todas',
    busquedaTexto: ''
  },
  ordenActual: 'recomendacion',
  ofertasOcultas: new Set(),
  ultimaOfertaOcultada: null,
  ofertasSeleccionadas: new Set(),
  ultimoFocoAntesModal: null,
  chatActual: [],
  perfilDetectado: null,
  ultimoTextoUsuario: '',
  sectoresActivos: [],
  ultimoSectorDescartado: null
};

/* ==========================================================================
   3. FUNCIONES COMUNES DEL ENCABEZADO (Ejecutan en todos los HTML)
   ========================================================================== */

/**
 * Anuncia mensajes dinámicos mediante región aria-live.
 * Principio HCI: Visibilidad del estado del sistema y Experiencias comparables.
 */
function anunciarAccesible(mensaje) {
  const anunciador = document.getElementById('anunciador-global');
  if (!anunciador) return;
  anunciador.textContent = '';
  window.setTimeout(() => {
    anunciador.textContent = mensaje;
  }, 40);
}

/**
 * Activa/desactiva las etiquetas pedagógicas de principios HCI en pantalla.
 */
function inicializarInterruptorHCI() {
  const btnToggle = document.getElementById('btn-toggle-hci');
  if (!btnToggle) return;

  btnToggle.addEventListener('click', () => {
    const activo = btnToggle.getAttribute('aria-checked') === 'true';
    const nuevoEstado = !activo;
    btnToggle.setAttribute('aria-checked', String(nuevoEstado));
    document.body.classList.toggle('mostrar-hci', nuevoEstado);
    anunciarAccesible(
      nuevoEstado
        ? 'Etiquetas de principios HCI activadas.'
        : 'Etiquetas de principios HCI ocultadas.'
    );
  });
}

/**
 * Configura popovers de notificaciones, perfil y el buscador global multipágina.
 */
function inicializarUtilidadesHeader() {
  const paresPopover = [
    { btnId: 'btn-notificaciones', panelId: 'panel-notificaciones' },
    { btnId: 'btn-perfil', panelId: 'panel-perfil' }
  ];

  function cerrarPopovers() {
    paresPopover.forEach((par) => {
      const b = document.getElementById(par.btnId);
      const p = document.getElementById(par.panelId);
      if (b && p) {
        b.setAttribute('aria-expanded', 'false');
        p.hidden = true;
      }
    });
  }

  paresPopover.forEach(({ btnId, panelId }) => {
    const btn = document.getElementById(btnId);
    const panel = document.getElementById(panelId);
    if (!btn || !panel) return;

    btn.addEventListener('click', (evento) => {
      evento.stopPropagation();
      const abierto = btn.getAttribute('aria-expanded') === 'true';
      cerrarPopovers();
      btn.setAttribute('aria-expanded', String(!abierto));
      panel.hidden = abierto;
    });
  });

  document.addEventListener('click', (evento) => {
    if (!evento.target.closest('.utilidad-contenedor')) {
      cerrarPopovers();
    }
  });

  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape') {
      cerrarPopovers();
    }
  });

  // Buscador global: filtra en recomendadas.html o redirige con parámetro ?q=
  const formBusqueda = document.getElementById('form-busqueda-global');
  const inputBusqueda = document.getElementById('input-busqueda-global');
  if (formBusqueda && inputBusqueda) {
    formBusqueda.addEventListener('submit', (evento) => {
      evento.preventDefault();
      const termino = inputBusqueda.value.trim();
      const estaEnRecomendadas = Boolean(document.getElementById('lista-ofertas-recomendadas'));

      if (estaEnRecomendadas) {
        estadoApp.filtros.busquedaTexto = termino.toLowerCase();
        renderOfertas();
        anunciarAccesible('Mostrando ofertas filtradas según tu búsqueda.');
      } else {
        const destino = termino
          ? `recomendadas.html?q=${encodeURIComponent(termino)}`
          : 'recomendadas.html';
        window.location.href = destino;
      }
    });
  }
}

/* ==========================================================================
   4. INTERFAZ 1: DETALLE DE LA OFERTA (oferta.html)
   ========================================================================== */

/**
 * Muestra "Analizando la oferta..." durante 1,5 s con aria-live y luego el resumen.
 * Principio HCI: Visibilidad del estado del sistema y Transparencia IA.
 */
function iniciarAnalisisOfertaIA() {
  const contenedor = document.getElementById('contenedor-resumen-ia');
  if (!contenedor) return;

  if (estadoApp.temporizadorIA) {
    window.clearTimeout(estadoApp.temporizadorIA);
  }

  contenedor.innerHTML = '<p class="estado-analizando">Analizando la oferta...</p>';

  estadoApp.temporizadorIA = window.setTimeout(() => {
    renderResumenOfertaIA();
  }, 1500);
}

/**
 * Renderiza los puntos del resumen generado por IA.
 */
function renderResumenOfertaIA() {
  const contenedor = document.getElementById('contenedor-resumen-ia');
  if (!contenedor) return;

  const puntos = RESUMENES_OFERTA_IA[estadoApp.indiceResumenIA];
  contenedor.innerHTML = `<ul>${puntos.map((texto) => `<li>${texto}</li>`).join('')}</ul>`;
}

/**
 * Tooltips accesibles en SQL y Power BI (clic, teclado y tecla Escape).
 * Principio HCI: Descubribilidad y Experiencias comparables.
 */
function inicializarTooltipsOferta() {
  const botonesAyuda = document.querySelectorAll('.btn-ayuda');
  if (botonesAyuda.length === 0) return;

  function cerrarTodosTooltips(devolverFoco = false) {
    botonesAyuda.forEach((btn) => {
      const estabaAbierto = btn.getAttribute('aria-expanded') === 'true';
      const tooltip = document.getElementById(btn.getAttribute('aria-controls'));
      btn.setAttribute('aria-expanded', 'false');
      if (tooltip) tooltip.hidden = true;
      if (estabaAbierto && devolverFoco) {
        btn.focus();
      }
    });
  }

  botonesAyuda.forEach((btn) => {
    btn.addEventListener('click', (evento) => {
      evento.stopPropagation();
      const tooltip = document.getElementById(btn.getAttribute('aria-controls'));
      const estaAbierto = btn.getAttribute('aria-expanded') === 'true';

      cerrarTodosTooltips(false);
      if (!estaAbierto && tooltip) {
        btn.setAttribute('aria-expanded', 'true');
        tooltip.hidden = false;
      }
    });
  });

  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape') {
      cerrarTodosTooltips(true);
    }
  });

  document.addEventListener('click', (evento) => {
    if (!evento.target.closest('.item-con-tooltip')) {
      cerrarTodosTooltips(false);
    }
  });
}

/**
 * Acciones de oferta.html: Ver texto original, feedback IA, validación CV y localStorage.
 */
function inicializarPaginaOferta() {
  if (!document.getElementById('contenedor-resumen-ia')) return;

  iniciarAnalisisOfertaIA();
  inicializarTooltipsOferta();

  const btnOriginal = document.getElementById('btn-ver-original');
  const cajaOriginal = document.getElementById('texto-original-oferta');
  const btnNoUtil = document.getElementById('btn-no-util');
  const btnReintentar = document.getElementById('btn-reintentar-ia');
  const feedbackIA = document.getElementById('feedback-ia-mensaje');
  const checkCV = document.getElementById('check-cv-adjunto');
  const errorCV = document.getElementById('error-cv-adjunto');
  const btnPostular = document.getElementById('btn-postular');
  const confirmacionBox = document.getElementById('confirmacion-postulacion');
  const btnGuardar = document.getElementById('btn-guardar-oferta');

  if (btnOriginal && cajaOriginal) {
    btnOriginal.addEventListener('click', () => {
      const expandido = btnOriginal.getAttribute('aria-expanded') === 'true';
      btnOriginal.setAttribute('aria-expanded', String(!expandido));
      cajaOriginal.hidden = expandido;
      btnOriginal.textContent = expandido ? 'Ver texto original' : 'Ocultar texto original';
    });
  }

  if (btnNoUtil && feedbackIA) {
    btnNoUtil.addEventListener('click', () => {
      feedbackIA.textContent = 'Gracias, usaremos tu respuesta para mejorar.';
    });
  }

  if (btnReintentar) {
    btnReintentar.addEventListener('click', () => {
      estadoApp.indiceResumenIA = (estadoApp.indiceResumenIA + 1) % RESUMENES_OFERTA_IA.length;
      if (feedbackIA) feedbackIA.textContent = '';
      iniciarAnalisisOfertaIA();
    });
  }

  // Principio HCI (Prevención de errores): valida casilla "CV adjunto" antes de enviar
  if (btnPostular && checkCV && errorCV && confirmacionBox) {
    checkCV.addEventListener('change', () => {
      if (checkCV.checked) errorCV.hidden = true;
    });

    btnPostular.addEventListener('click', () => {
      if (!checkCV.checked) {
        errorCV.hidden = false;
        checkCV.focus();
        return;
      }

      errorCV.hidden = true;
      confirmacionBox.textContent = 'Postulación enviada · Código CE-2026-0457';
      confirmacionBox.hidden = false;
      btnPostular.disabled = true;
      btnPostular.textContent = 'Postulación registrada';
      anunciarAccesible('Postulación enviada. Código CE-2026-0457.');
    });
  }

  // Persistencia segura en localStorage dentro de try/catch
  const CLAVE_GUARDADA = 'conecta_empleo_oferta_guardada_1';
  if (btnGuardar) {
    try {
      if (window.localStorage.getItem(CLAVE_GUARDADA) === 'true') {
        btnGuardar.setAttribute('aria-pressed', 'true');
        btnGuardar.textContent = 'Guardada · Te recordaremos 2 días antes del cierre';
      }
    } catch (errorStorage) {
      // Continúa sin interrumpir si localStorage está bloqueado
    }

    btnGuardar.addEventListener('click', () => {
      const estaGuardada = btnGuardar.getAttribute('aria-pressed') === 'true';
      const nuevoEstado = !estaGuardada;
      btnGuardar.setAttribute('aria-pressed', String(nuevoEstado));
      btnGuardar.textContent = nuevoEstado
        ? 'Guardada · Te recordaremos 2 días antes del cierre'
        : 'Guardar oferta';

      try {
        window.localStorage.setItem(CLAVE_GUARDADA, String(nuevoEstado));
      } catch (errorStorage) {
        // Manejo seguro ante restricciones del navegador
      }

      anunciarAccesible(
        nuevoEstado
          ? 'Oferta guardada. Te recordaremos 2 días antes del cierre.'
          : 'Oferta quitada de guardados.'
      );
    });
  }
}

/* ==========================================================================
   5. INTERFAZ 2: OFERTAS RECOMENDADAS PARA TI (recomendadas.html)
   ========================================================================== */

function formatearSoles(monto) {
  return `S/ ${monto.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}`;
}

/**
 * Filtra y ordena el catálogo de ofertas.
 * Principio HCI: Clasificación múltiple y Ofrece opciones.
 */
function filtrarOfertas() {
  const { salarioMinimo, modalidades, ubicacion, busquedaTexto } = estadoApp.filtros;

  const filtradas = OFERTAS_RECOMENDADAS.filter((oferta) => {
    if (estadoApp.ofertasOcultas.has(oferta.id)) return false;
    if (oferta.sueldo < salarioMinimo) return false;
    if (modalidades.size > 0 && !modalidades.has(oferta.modalidad)) return false;
    if (ubicacion !== 'Todas' && oferta.ubicacion !== ubicacion) return false;
    if (busquedaTexto) {
      const texto = `${oferta.cargo} ${oferta.empresa} ${oferta.ubicacion}`.toLowerCase();
      if (!texto.includes(busquedaTexto)) return false;
    }
    return true;
  });

  return filtradas.sort((a, b) => {
    if (estadoApp.ordenActual === 'sueldo') return b.sueldo - a.sueldo;
    if (estadoApp.ordenActual === 'fecha') return a.fechaOrden - b.fechaOrden;
    return a.recomendacionOrden - b.recomendacionOrden;
  });
}

function renderChipsFiltros() {
  const contenedor = document.getElementById('contenedor-chips-filtros');
  if (!contenedor) return;

  const chips = [
    {
      tipo: 'salario',
      valor: 'salario',
      etiqueta: `Desde ${formatearSoles(estadoApp.filtros.salarioMinimo)}`
    }
  ];

  estadoApp.filtros.modalidades.forEach((mod) => {
    chips.push({ tipo: 'modalidad', valor: mod, etiqueta: mod });
  });

  if (estadoApp.filtros.ubicacion !== 'Todas') {
    chips.push({
      tipo: 'ubicacion',
      valor: estadoApp.filtros.ubicacion,
      etiqueta: estadoApp.filtros.ubicacion
    });
  }

  if (estadoApp.filtros.busquedaTexto) {
    chips.push({
      tipo: 'busqueda',
      valor: estadoApp.filtros.busquedaTexto,
      etiqueta: `Búsqueda: "${estadoApp.filtros.busquedaTexto}"`
    });
  }

  contenedor.innerHTML = chips
    .map(
      (chip) => `
      <span class="chip-filtro">
        <span>${chip.etiqueta}</span>
        <button
          type="button"
          class="btn-quitar-chip"
          data-chip-tipo="${chip.tipo}"
          data-chip-valor="${chip.valor}"
          aria-label="Quitar filtro ${chip.etiqueta}"
        >✕</button>
      </span>
    `
    )
    .join('');
}

/**
 * Renderiza tarjetas de oferta con barra de progreso accesible, explicación IA y acciones.
 * Principio HCI: Revelación, Transparencia y Prevención de errores.
 */
function renderOfertas() {
  const contenedor = document.getElementById('lista-ofertas-recomendadas');
  if (!contenedor) return;

  renderChipsFiltros();
  const ofertasVisibles = filtrarOfertas();

  if (ofertasVisibles.length === 0) {
    contenedor.innerHTML = `
      <div class="tarjeta">
        <p><strong>No hay ofertas que coincidan con los filtros actuales.</strong></p>
        <p class="texto-secundario-sm">Prueba reducir el rango salarial o activar más modalidades.</p>
      </div>
    `;
    actualizarBarraComparacion();
    return;
  }

  contenedor.innerHTML = ofertasVisibles
    .map((oferta) => {
      const porcentaje = Math.round((oferta.requisitosCumplidos / oferta.requisitosTotales) * 100);
      const estaSeleccionada = estadoApp.ofertasSeleccionadas.has(oferta.id);

      const bloqueAdvertencia = oferta.requisitoFaltante
        ? `<div class="aviso-requisito-faltante" role="note">
             <span aria-hidden="true">⚠️</span> ${oferta.requisitoFaltante}
           </div>`
        : '';

      return `
        <article class="tarjeta posicion-relativa" aria-labelledby="titulo-${oferta.id}">
          <span class="etiqueta-hci">Human-AI Interaction: Transparencia y explicación</span>
          <div class="tarjeta-oferta-grid">
            <div>
              <h2 id="titulo-${oferta.id}" class="oferta-titulo-card">${oferta.cargo}</h2>
              <p class="empresa-nombre">${oferta.empresa} · ${formatearSoles(oferta.sueldo)} · ${oferta.modalidad} (${oferta.ubicacion})</p>
              <p class="explicacion-ia-linea">
                <strong>¿Por qué te la sugerimos?</strong> ${oferta.razonIA}
              </p>
              ${bloqueAdvertencia}
            </div>

            <div class="bloque-compatibilidad">
              <p class="texto-compatibilidad">
                Cumples ${oferta.requisitosCumplidos} de ${oferta.requisitosTotales} requisitos indispensables (${porcentaje} %)
              </p>
              <div
                class="barra-progreso-pista"
                role="progressbar"
                aria-valuenow="${oferta.requisitosCumplidos}"
                aria-valuemin="0"
                aria-valuemax="${oferta.requisitosTotales}"
                aria-label="Cumples ${oferta.requisitosCumplidos} de ${oferta.requisitosTotales} requisitos indispensables"
              >
                <div class="barra-progreso-relleno" style="width: ${porcentaje}%"></div>
              </div>
            </div>

            <div class="acciones-tarjeta-oferta">
              <div class="campo-checkbox">
                <input
                  type="checkbox"
                  id="comparar-${oferta.id}"
                  class="check-comparar"
                  data-oferta-id="${oferta.id}"
                  ${estaSeleccionada ? 'checked' : ''}
                >
                <label for="comparar-${oferta.id}">Comparar</label>
              </div>
              <button
                type="button"
                class="btn-secundario-sm btn-no-relevante"
                data-oferta-id="${oferta.id}"
              >
                No es relevante
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  actualizarBarraComparacion();
}

function actualizarBarraComparacion() {
  const barra = document.getElementById('barra-comparacion');
  const texto = document.getElementById('texto-seleccionadas');
  if (!barra || !texto) return;

  const cantidad = estadoApp.ofertasSeleccionadas.size;
  const mostrar = cantidad >= 2;
  barra.hidden = !mostrar;
  if (mostrar) {
    texto.innerHTML = `<strong>${cantidad} ofertas seleccionadas</strong>`;
  }
}

/**
 * Abre el modal accesible de comparación con foco atrapado y diferencias textuales.
 * Principio HCI: Reconocer antes que recordar y Experiencias comparables.
 */
function abrirComparador() {
  const modal = document.getElementById('modal-comparador');
  const cajaModal = modal ? modal.querySelector('.modal-caja') : null;
  const thead = document.getElementById('tabla-comparar-head');
  const tbody = document.getElementById('tabla-comparar-body');
  if (!modal || !cajaModal || !thead || !tbody) return;

  const seleccionadas = OFERTAS_RECOMENDADAS.filter((o) =>
    estadoApp.ofertasSeleccionadas.has(o.id)
  );
  if (seleccionadas.length < 2) return;

  const sueldoMaximo = Math.max(...seleccionadas.map((o) => o.sueldo));
  const maxRequisitos = Math.max(...seleccionadas.map((o) => o.requisitosCumplidos));

  thead.innerHTML = `
    <tr>
      <th scope="col">Criterio</th>
      ${seleccionadas.map((o) => `<th scope="col">${o.cargo}<br><span class="texto-secundario-sm">${o.empresa}</span></th>`).join('')}
    </tr>
  `;

  tbody.innerHTML = `
    <tr>
      <th scope="row">Sueldo mensual</th>
      ${seleccionadas
        .map((o) => {
          const nota = o.sueldo === sueldoMaximo ? '<br><span class="destacado-diferencia">Mayor sueldo ofrecido</span>' : '';
          return `<td>${formatearSoles(o.sueldo)}${nota}</td>`;
        })
        .join('')}
    </tr>
    <tr>
      <th scope="row">Modalidad</th>
      ${seleccionadas
        .map((o) => {
          const nota = o.modalidad === 'Remoto' ? '<br><span class="destacado-diferencia">100 % trabajo remoto</span>' : '';
          return `<td>${o.modalidad}${nota}</td>`;
        })
        .join('')}
    </tr>
    <tr>
      <th scope="row">Ubicación</th>
      ${seleccionadas.map((o) => `<td>${o.ubicacion}</td>`).join('')}
    </tr>
    <tr>
      <th scope="row">Compatibilidad</th>
      ${seleccionadas
        .map((o) => {
          const nota =
            o.requisitosCumplidos === maxRequisitos
              ? '<br><span class="destacado-diferencia">Mayor ajuste a tu perfil</span>'
              : '';
          return `<td>${o.requisitosCumplidos} de ${o.requisitosTotales} requisitos${nota}</td>`;
        })
        .join('')}
    </tr>
    <tr>
      <th scope="row">Beneficios</th>
      ${seleccionadas.map((o) => `<td>${o.beneficios}</td>`).join('')}
    </tr>
    <tr>
      <th scope="row">Crecimiento</th>
      ${seleccionadas.map((o) => `<td>${o.crecimiento}</td>`).join('')}
    </tr>
  `;

  estadoApp.ultimoFocoAntesModal = document.activeElement;
  modal.hidden = false;
  cajaModal.focus();
}

function cerrarComparador() {
  const modal = document.getElementById('modal-comparador');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  if (estadoApp.ultimoFocoAntesModal) {
    estadoApp.ultimoFocoAntesModal.focus();
  }
}

function renderMisPostulaciones() {
  const lista = document.getElementById('lista-mis-postulaciones');
  if (!lista) return;

  lista.innerHTML = POSTULACIONES_USUARIO.map((item) => {
    const claseExtra = item.estado === 'Entrevista programada' ? 'estado-entrevista' : '';
    return `
      <li class="item-postulacion">
        <span><strong>${item.puesto}</strong></span>
        <span class="estado-postulacion-badge ${claseExtra}">
          <span aria-hidden="true">${item.icono}</span> ${item.estado}
        </span>
      </li>
    `;
  }).join('');
}

function inicializarPaginaRecomendadas() {
  const listaOfertas = document.getElementById('lista-ofertas-recomendadas');
  if (!listaOfertas) return;

  // Lee parámetro ?q= si el usuario buscó desde otra página HTML
  const params = new URLSearchParams(window.location.search);
  const queryInicial = params.get('q');
  if (queryInicial) {
    estadoApp.filtros.busquedaTexto = queryInicial.trim().toLowerCase();
    const inputGlobal = document.getElementById('input-busqueda-global');
    if (inputGlobal) inputGlobal.value = queryInicial;
  }

  const rangoSalario = document.getElementById('filtro-salario');
  const textoSalario = document.getElementById('valor-salario-texto');
  const checksModalidad = document.querySelectorAll('.check-modalidad');
  const selectUbicacion = document.getElementById('filtro-ubicacion');
  const selectOrdenar = document.getElementById('select-ordenar');
  const contenedorChips = document.getElementById('contenedor-chips-filtros');
  const avisoOcultada = document.getElementById('aviso-oferta-ocultada');
  const btnDeshacerOcultar = document.getElementById('btn-deshacer-ocultar');
  const btnComparar = document.getElementById('btn-comparar-ahora');
  const btnCerrarModal = document.getElementById('btn-cerrar-modal');
  const modal = document.getElementById('modal-comparador');
  const btnSimular = document.getElementById('btn-simular-actualizacion');
  const anuncioPost = document.getElementById('anuncio-postulaciones');
  const btnEditarPref = document.getElementById('btn-editar-preferencias');
  const panelPref = document.getElementById('panel-preferencias');
  const btnGuardarPref = document.getElementById('btn-guardar-preferencias');

  if (rangoSalario && textoSalario) {
    rangoSalario.addEventListener('input', () => {
      const valor = Number(rangoSalario.value);
      estadoApp.filtros.salarioMinimo = valor;
      textoSalario.textContent = `Desde ${formatearSoles(valor)}`;
      renderOfertas();
    });
  }

  checksModalidad.forEach((check) => {
    check.addEventListener('change', () => {
      if (check.checked) {
        estadoApp.filtros.modalidades.add(check.value);
      } else {
        estadoApp.filtros.modalidades.delete(check.value);
      }
      renderOfertas();
    });
  });

  if (selectUbicacion) {
    selectUbicacion.addEventListener('change', () => {
      estadoApp.filtros.ubicacion = selectUbicacion.value;
      renderOfertas();
    });
  }

  if (selectOrdenar) {
    selectOrdenar.addEventListener('change', () => {
      estadoApp.ordenActual = selectOrdenar.value;
      renderOfertas();
    });
  }

  if (contenedorChips) {
    contenedorChips.addEventListener('click', (evento) => {
      const btn = evento.target.closest('.btn-quitar-chip');
      if (!btn) return;

      const { chipTipo, chipValor } = btn.dataset;
      if (chipTipo === 'salario' && rangoSalario && textoSalario) {
        estadoApp.filtros.salarioMinimo = 6000;
        rangoSalario.value = '6000';
        textoSalario.textContent = 'Desde S/ 6 000';
      } else if (chipTipo === 'modalidad') {
        estadoApp.filtros.modalidades.delete(chipValor);
        const checkbox = document.querySelector(`.check-modalidad[value="${chipValor}"]`);
        if (checkbox) checkbox.checked = false;
      } else if (chipTipo === 'ubicacion' && selectUbicacion) {
        estadoApp.filtros.ubicacion = 'Todas';
        selectUbicacion.value = 'Todas';
      } else if (chipTipo === 'busqueda') {
        estadoApp.filtros.busquedaTexto = '';
        const inputGlobal = document.getElementById('input-busqueda-global');
        if (inputGlobal) inputGlobal.value = '';
      }
      renderOfertas();
    });
  }

  listaOfertas.addEventListener('change', (evento) => {
    const check = evento.target.closest('.check-comparar');
    if (!check) return;
    const id = check.dataset.ofertaId;
    if (check.checked) {
      estadoApp.ofertasSeleccionadas.add(id);
    } else {
      estadoApp.ofertasSeleccionadas.delete(id);
    }
    actualizarBarraComparacion();
  });

  listaOfertas.addEventListener('click', (evento) => {
    const btnOcultar = evento.target.closest('.btn-no-relevante');
    if (!btnOcultar) return;
    const id = btnOcultar.dataset.ofertaId;
    estadoApp.ofertasOcultas.add(id);
    estadoApp.ofertasSeleccionadas.delete(id);
    estadoApp.ultimaOfertaOcultada = id;
    if (avisoOcultada) avisoOcultada.hidden = false;
    renderOfertas();
  });

  if (btnDeshacerOcultar && avisoOcultada) {
    btnDeshacerOcultar.addEventListener('click', () => {
      if (estadoApp.ultimaOfertaOcultada) {
        estadoApp.ofertasOcultas.delete(estadoApp.ultimaOfertaOcultada);
        estadoApp.ultimaOfertaOcultada = null;
      }
      avisoOcultada.hidden = true;
      renderOfertas();
    });
  }

  if (btnComparar) btnComparar.addEventListener('click', abrirComparador);
  if (btnCerrarModal) btnCerrarModal.addEventListener('click', cerrarComparador);

  if (modal) {
    modal.addEventListener('click', (evento) => {
      if (evento.target === modal) cerrarComparador();
    });

    modal.addEventListener('keydown', (evento) => {
      if (evento.key === 'Escape') {
        cerrarComparador();
        return;
      }
      if (evento.key === 'Tab') {
        const enfocables = modal.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (enfocables.length === 0) return;
        const primero = enfocables[0];
        const ultimo = enfocables[enfocables.length - 1];

        if (evento.shiftKey && document.activeElement === primero) {
          evento.preventDefault();
          ultimo.focus();
        } else if (!evento.shiftKey && document.activeElement === ultimo) {
          evento.preventDefault();
          primero.focus();
        }
      }
    });
  }

  if (btnSimular) {
    btnSimular.addEventListener('click', () => {
      const primera = POSTULACIONES_USUARIO[0];
      if (primera.estado === 'Enviada') {
        primera.estado = 'En revisión';
        primera.icono = '🔎';
      } else if (primera.estado === 'En revisión') {
        primera.estado = 'Entrevista programada';
        primera.icono = '📅';
      } else {
        primera.estado = 'Enviada';
        primera.icono = '📨';
      }
      renderMisPostulaciones();
      if (anuncioPost) {
        anuncioPost.textContent = `Actualización: ${primera.puesto} ahora está ${primera.estado}.`;
      }
    });
  }

  if (btnEditarPref && panelPref) {
    btnEditarPref.addEventListener('click', () => {
      const abierto = btnEditarPref.getAttribute('aria-expanded') === 'true';
      btnEditarPref.setAttribute('aria-expanded', String(!abierto));
      panelPref.hidden = abierto;
    });
  }

  if (btnGuardarPref && panelPref && btnEditarPref) {
    btnGuardarPref.addEventListener('click', () => {
      btnEditarPref.setAttribute('aria-expanded', 'false');
      panelPref.hidden = true;
      anunciarAccesible('Preferencias actualizadas.');
    });
  }

  renderOfertas();
  renderMisPostulaciones();
}

/* ==========================================================================
   6. INTERFAZ 3: ASISTENTE DE CARRERA Y MENTORÍAS (asistente.html)
   ========================================================================== */

function responderAsistente(textoUsuario) {
  const textoNormalizado = textoUsuario.toLowerCase();
  estadoApp.ultimoTextoUsuario = textoUsuario;
  estadoApp.chatActual.push({ autor: 'usuario', texto: textoUsuario });

  const perfilEncontrado = PERFILES_ASISTENTE.find((perfil) =>
    perfil.claves.some((clave) => textoNormalizado.includes(clave))
  );

  if (perfilEncontrado) {
    estadoApp.perfilDetectado = perfilEncontrado;
    estadoApp.chatActual.push({
      autor: 'asistente',
      texto: perfilEncontrado.confirmacion,
      requiereConfirmacion: true
    });
  } else {
    estadoApp.perfilDetectado = null;
    estadoApp.chatActual.push({
      autor: 'asistente',
      texto: 'No estoy seguro de haber entendido. ¿Puedes contarme qué tareas haces en tu trabajo? (Por ejemplo: atención al cliente, ventas, docente o contabilidad).',
      requiereConfirmacion: false
    });
  }

  renderChatAsistente();
}

function renderChatAsistente() {
  const contenedor = document.getElementById('chat-mensajes');
  if (!contenedor) return;

  contenedor.innerHTML = estadoApp.chatActual
    .map((msg, indice) => {
      const esUsuario = msg.autor === 'usuario';
      const claseBurbuja = esUsuario ? 'burbuja-usuario' : 'burbuja-asistente';
      const nombreAutor = esUsuario ? 'Tú' : 'Asistente de carrera (IA simulada)';

      const botonesConfirmacion =
        !esUsuario && msg.requiereConfirmacion
          ? `<div class="fila-confirmacion-chat">
               <button type="button" class="btn-primario btn-confirmar-chat" data-msg-index="${indice}">
                 Sí, continuar
               </button>
               <button type="button" class="btn-secundario-sm btn-corregir-chat">
                 Corregir
               </button>
             </div>`
          : '';

      return `
        <div class="burbuja-chat ${claseBurbuja}">
          <span class="burbuja-autor">${nombreAutor}</span>
          <div>${msg.texto}</div>
          ${botonesConfirmacion}
        </div>
      `;
    })
    .join('');

  contenedor.scrollTop = contenedor.scrollHeight;
}

function renderSectoresSugeridos() {
  const contenedor = document.getElementById('contenedor-sectores-sugeridos');
  if (!contenedor) return;

  if (estadoApp.sectoresActivos.length === 0) {
    contenedor.innerHTML = `
      <p class="estado-vacio-sugerencias">
        Cuéntame tu experiencia en el chat y pulsa "Sí, continuar" para ver sectores compatibles contigo.
      </p>
    `;
    return;
  }

  contenedor.innerHTML = estadoApp.sectoresActivos
    .map(
      (sector) => `
      <article class="tarjeta-sector" aria-labelledby="titulo-${sector.id}">
        <h3 id="titulo-${sector.id}" class="sector-titulo">${sector.titulo}</h3>

        <p class="titulo-menor">Habilidades que ya tienes:</p>
        <ul class="sector-lista-habilidades">
          ${sector.tienes.map((hab) => `<li>${hab}</li>`).join('')}
        </ul>

        <p class="titulo-menor">Te falta:</p>
        <ul class="sector-lista-habilidades">
          ${sector.falta.map((hab) => `<li>${hab}</li>`).join('')}
        </ul>

        <div class="acciones-sector">
          <button
            type="button"
            class="btn-secundario-sm btn-ver-ruta"
            aria-expanded="false"
            aria-controls="ruta-${sector.id}"
          >
            Ver ruta de aprendizaje
          </button>
          <div id="ruta-${sector.id}" class="caja-ruta-aprendizaje" hidden>
            <strong>Ruta sugerida (3 pasos):</strong>
            <ul class="sector-lista-habilidades">
              ${sector.ruta.map((paso) => `<li>${paso}</li>`).join('')}
            </ul>
          </div>

          <button
            type="button"
            class="btn-secundario-sm btn-pedir-mentor"
            aria-expanded="false"
            aria-controls="mentor-${sector.id}"
          >
            Hablar con un mentor
          </button>
          <div id="mentor-${sector.id}" class="caja-confirmar-mentor" hidden>
            <p class="texto-secundario-sm">El asistente nunca agenda sin tu permiso. ¿Confirmas solicitar sesión de 20 min?</p>
            <button type="button" class="btn-primario btn-confirmar-mentor">
              Confirmar solicitud
            </button>
          </div>

          <button
            type="button"
            class="btn-secundario-sm btn-descartar-sector"
            data-sector-id="${sector.id}"
          >
            No me interesa
          </button>
        </div>
      </article>
    `
    )
    .join('');
}

function inicializarPaginaAsistente() {
  const chatMensajes = document.getElementById('chat-mensajes');
  if (!chatMensajes) return;

  const formChat = document.getElementById('form-chat-asistente');
  const inputChat = document.getElementById('input-chat');
  const btnMicro = document.getElementById('btn-microfono');
  const estadoVoz = document.getElementById('estado-voz');
  const listaHistorial = document.getElementById('lista-historial-chat');
  const btnNuevaConv = document.getElementById('btn-nueva-conversacion');
  const contenedorSectores = document.getElementById('contenedor-sectores-sugeridos');
  const avisoDescartado = document.getElementById('aviso-sector-descartado');
  const btnDeshacerSector = document.getElementById('btn-deshacer-sector');

  estadoApp.chatActual = [
    {
      autor: 'asistente',
      texto: 'Hola, soy tu asistente de carrera. Cuéntame qué experiencia tienes o qué tareas realizas para explorar nuevos sectores juntos.',
      requiereConfirmacion: false
    }
  ];
  renderChatAsistente();

  if (formChat && inputChat) {
    formChat.addEventListener('submit', (evento) => {
      evento.preventDefault();
      const texto = inputChat.value.trim();
      if (!texto) return;
      inputChat.value = '';
      responderAsistente(texto);
    });
  }

  chatMensajes.addEventListener('click', (evento) => {
    const btnConfirmar = evento.target.closest('.btn-confirmar-chat');
    const btnCorregir = evento.target.closest('.btn-corregir-chat');

    if (btnConfirmar && estadoApp.perfilDetectado) {
      estadoApp.sectoresActivos = estadoApp.perfilDetectado.sectores.map((s) => ({ ...s }));
      renderSectoresSugeridos();
      anunciarAccesible('Sugerencias de sectores mostradas en el panel derecho.');
    }

    if (btnCorregir && inputChat) {
      inputChat.value = estadoApp.ultimoTextoUsuario;
      inputChat.focus();
      anunciarAccesible('Texto devuelto al campo para editarlo.');
    }
  });

  if (btnMicro && estadoVoz && inputChat) {
    btnMicro.addEventListener('click', () => {
      const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognitionAPI) {
        estadoVoz.textContent = 'Tu navegador no admite voz. Puedes escribir tu mensaje.';
        return;
      }

      const reconocimiento = new SpeechRecognitionAPI();
      reconocimiento.lang = 'es-PE';
      reconocimiento.interimResults = false;
      reconocimiento.maxAlternatives = 1;

      estadoVoz.textContent = 'Escuchando en español (es-PE)... Habla ahora.';
      reconocimiento.start();

      reconocimiento.onresult = (evento) => {
        inputChat.value = evento.results[0][0].transcript;
        estadoVoz.textContent = 'Mensaje dictado. Revisa el texto y pulsa Enviar.';
        inputChat.focus();
      };

      reconocimiento.onerror = () => {
        estadoVoz.textContent = 'No se pudo captar el audio. Puedes escribir tu mensaje.';
      };
    });
  }

  if (listaHistorial) {
    listaHistorial.addEventListener('click', (evento) => {
      const btnHist = evento.target.closest('.btn-historial');
      if (!btnHist) return;

      document.querySelectorAll('.btn-historial').forEach((b) => b.classList.remove('activo'));
      btnHist.classList.add('activo');

      const conv = HISTORIAL_CONVERSACIONES[Number(btnHist.dataset.historial)];
      if (!conv) return;

      estadoApp.perfilDetectado = PERFILES_ASISTENTE[conv.perfilIndex];
      estadoApp.ultimoTextoUsuario = conv.mensajes[0].texto;
      estadoApp.chatActual = [
        { autor: 'usuario', texto: conv.mensajes[0].texto },
        { autor: 'asistente', texto: conv.mensajes[1].texto, requiereConfirmacion: true }
      ];
      estadoApp.sectoresActivos = [];
      renderChatAsistente();
      renderSectoresSugeridos();
    });
  }

  if (btnNuevaConv) {
    btnNuevaConv.addEventListener('click', () => {
      estadoApp.chatActual = [
        {
          autor: 'asistente',
          texto: 'Nueva conversación iniciada. ¿En qué área tienes experiencia y hacia qué sector te gustaría moverte?',
          requiereConfirmacion: false
        }
      ];
      estadoApp.perfilDetectado = null;
      estadoApp.sectoresActivos = [];
      renderChatAsistente();
      renderSectoresSugeridos();
      if (inputChat) inputChat.focus();
    });
  }

  if (contenedorSectores) {
    contenedorSectores.addEventListener('click', (evento) => {
      const btnRuta = evento.target.closest('.btn-ver-ruta');
      if (btnRuta) {
        const caja = document.getElementById(btnRuta.getAttribute('aria-controls'));
        const abierta = btnRuta.getAttribute('aria-expanded') === 'true';
        btnRuta.setAttribute('aria-expanded', String(!abierta));
        if (caja) caja.hidden = abierta;
        return;
      }

      const btnMentor = evento.target.closest('.btn-pedir-mentor');
      if (btnMentor) {
        const caja = document.getElementById(btnMentor.getAttribute('aria-controls'));
        const abierta = btnMentor.getAttribute('aria-expanded') === 'true';
        btnMentor.setAttribute('aria-expanded', String(!abierta));
        if (caja) caja.hidden = abierta;
        return;
      }

      const btnConfirmarMentor = evento.target.closest('.btn-confirmar-mentor');
      if (btnConfirmarMentor) {
        btnConfirmarMentor.parentElement.innerHTML =
          '<p class="caja-exito">Solicitud enviada a un mentor especialista. Te notificaremos por correo.</p>';
        anunciarAccesible('Solicitud de mentoría confirmada.');
        return;
      }

      const btnDescartar = evento.target.closest('.btn-descartar-sector');
      if (btnDescartar) {
        const id = btnDescartar.dataset.sectorId;
        const idx = estadoApp.sectoresActivos.findIndex((s) => s.id === id);
        if (idx !== -1) {
          estadoApp.ultimoSectorDescartado = estadoApp.sectoresActivos[idx];
          estadoApp.sectoresActivos.splice(idx, 1);
          if (avisoDescartado) avisoDescartado.hidden = false;
          renderSectoresSugeridos();
        }
      }
    });
  }

  if (btnDeshacerSector && avisoDescartado) {
    btnDeshacerSector.addEventListener('click', () => {
      if (estadoApp.ultimoSectorDescartado) {
        estadoApp.sectoresActivos.push(estadoApp.ultimoSectorDescartado);
        estadoApp.ultimoSectorDescartado = null;
      }
      avisoDescartado.hidden = true;
      renderSectoresSugeridos();
    });
  }
}

/* ==========================================================================
   7. INICIALIZACIÓN SEGURA POR PÁGINA
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  inicializarInterruptorHCI();
  inicializarUtilidadesHeader();
  inicializarPaginaOferta();
  inicializarPaginaRecomendadas();
  inicializarPaginaAsistente();
});