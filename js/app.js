// ControlMuni - Sistema de Ordenamiento y Gestión Municipal
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initModals();
  renderInitialData();
  setupEventListeners();
});

// Base de Datos Institucional Registral
const db = {
  pilares: [
    {
      id: "cuentas-claras",
      nombre: "Cuentas claras",
      icono: "fa-scale-balanced",
      color: "var(--primary)",
      colorBg: "rgba(95, 196, 147, 0.15)",
      descripcion: "Cuentas claras es más que software; es reestructuración del sistema de gestión municipal (organigrama, procesos, roles y recursos), con tecnología como apoyo, para que expedientes, gasto, patrimonio y rentas sean trazables y auditables.",
      cobertura: ["Expedientes", "Control de Gestión", "Tributario", "Finanzas", "Patrimonio", "Padrón"],
      indicador: "Trazabilidad completa de expedientes y gastos"
    },
    {
      id: "salud",
      nombre: "Salud",
      icono: "fa-heart-pulse",
      color: "var(--danger)",
      colorBg: "rgba(224, 122, 99, 0.15)",
      descripcion: "Gestión hospitalaria y adhesión a proyectos provinciales y nacionales, con rendiciones y resultados verificables.",
      cobertura: ["Expedientes", "Proyectos", "Finanzas", "Padrón", "Incidencias"],
      indicador: "Adhesiones vigentes con rendición al día"
    },
    {
      id: "seguridad",
      nombre: "Seguridad",
      icono: "fa-shield-halved",
      color: "var(--secondary)",
      colorBg: "rgba(180, 155, 232, 0.15)",
      descripcion: "Adhesión a proyectos provinciales y nacionales, con seguimiento de hitos, equipamiento e inversión.",
      cobertura: ["Expedientes", "Proyectos", "Finanzas", "Patrimonio", "Incidencias"],
      indicador: "Hitos cumplidos e inversión ejecutada"
    },
    {
      id: "educacion",
      nombre: "Educación",
      icono: "fa-graduation-cap",
      color: "var(--accent)",
      colorBg: "rgba(217, 139, 114, 0.15)",
      descripcion: "Acompañamiento a escuelas y colegios, adhesión a proyectos y fortalecimiento del capital humano.",
      cobertura: ["Expedientes", "Proyectos", "Padrón", "Incidencias", "Finanzas"],
      indicador: "Establecimientos acompañados y acciones ejecutadas"
    }
  ],
  proyectos: [
    { id: "PROY-CC-001", pilar: "Cuentas claras", nombre: "Digitalización integral de expedientes y archivo histórico", jurisdiccion: "Municipal", organismo: "Secretaría General", responsable: "Modernización Administrativa", estado: "En ejecución", avance: 55, detalle: "Caratulado digital, pases trazables y archivo histórico." },
    { id: "PROY-CC-002", pilar: "Cuentas claras", nombre: "Tablero de transparencia de gasto y patrimonio", jurisdiccion: "Municipal", organismo: "Hacienda y Finanzas", responsable: "Contaduría Municipal", estado: "En evaluación", avance: 20, detalle: "Indicadores públicos de ejecución presupuestaria y bienes." },
    { id: "PROY-SAL-001", pilar: "Salud", nombre: "Adhesión al Programa Provincial de Salud Territorial", jurisdiccion: "Provincial", organismo: "Ministerio de Salud de Misiones", responsable: "Secretaría de Salud", estado: "En ejecución", avance: 60, detalle: "Cobertura territorial, prestaciones e insumos." },
    { id: "PROY-SAL-002", pilar: "Salud", nombre: "Adhesión a programa nacional de salud comunitaria", jurisdiccion: "Nacional", organismo: "Ministerio de Salud de la Nación", responsable: "Secretaría de Salud", estado: "Adhesión presentada", avance: 30, detalle: "Documentación presentada; pendiente aprobación." },
    { id: "PROY-SEG-001", pilar: "Seguridad", nombre: "Convenio de articulación para seguridad ciudadana", jurisdiccion: "Provincial", organismo: "Ministerio de Gobierno de Misiones", responsable: "Secretaría de Gobierno", estado: "Aprobado", avance: 45, detalle: "Hitos de equipamiento y capacitación." },
    { id: "PROY-SEG-002", pilar: "Seguridad", nombre: "Fortalecimiento del sistema de monitoreo urbano", jurisdiccion: "Municipal", organismo: "Dirección de Seguridad", responsable: "Dirección de Seguridad", estado: "En evaluación", avance: 15, detalle: "Relevamiento de cámaras y conectividad." },
    { id: "PROY-EDU-001", pilar: "Educación", nombre: "Acompañamiento integral a escuelas y colegios", jurisdiccion: "Municipal", organismo: "Secretaría de Educación", responsable: "Dirección de Educación", estado: "En ejecución", avance: 65, detalle: "Relevamiento, mantenimiento y articulación institucional." },
    { id: "PROY-EDU-002", pilar: "Educación", nombre: "Adhesión a programa provincial de capital humano", jurisdiccion: "Provincial", organismo: "Ministerio de Educación de Misiones", responsable: "Dirección de Educación", estado: "En rendición", avance: 85, detalle: "Capacitaciones y acciones de formación." }
  ],
  tramites: [
    { id: "EXP-2026-0041", fecha: "2026-08-01", titular: "Persona física — identidad reservada", dni: "reservado", tipo: "Habilitación Comercial", pilar: "Cuentas claras", area: "Comercio e Inspección General", estado: "En Proceso", prioridad: "Alta" },
    { id: "EXP-2026-0040", fecha: "2026-07-31", titular: "Persona física — identidad reservada", dni: "reservado", tipo: "Plano de Mensura", pilar: "Cuentas claras", area: "Obras Privadas y Catastro", estado: "Aprobado", prioridad: "Media" },
    { id: "EXP-2026-0039", fecha: "2026-07-30", titular: "Persona física — identidad reservada", dni: "reservado", tipo: "Exención de Tasa", pilar: "Cuentas claras", area: "Rentas Municipal", estado: "Pendiente", prioridad: "Normal" },
    { id: "EXP-2026-0038", fecha: "2026-07-29", titular: "Persona física — identidad reservada", dni: "reservado", tipo: "Licencia de Conducir", pilar: "Seguridad", area: "Tránsito y Seguridad Vial", estado: "Finalizado", prioridad: "Normal" },
    { id: "EXP-2026-0037", fecha: "2026-07-28", titular: "Secretaría de Salud", dni: "—", tipo: "Adhesión a Programa Provincial de Salud", pilar: "Salud", area: "Secretaría de Salud", estado: "En Proceso", prioridad: "Alta" },
    { id: "EXP-2026-0036", fecha: "2026-07-27", titular: "Secretaría de Gobierno", dni: "—", tipo: "Convenio de Seguridad Ciudadana", pilar: "Seguridad", area: "Secretaría de Gobierno", estado: "Aprobado", prioridad: "Alta" },
    { id: "EXP-2026-0035", fecha: "2026-07-26", titular: "Escuela N° 123", dni: "—", tipo: "Acompañamiento a Establecimiento Educativo", pilar: "Educación", area: "Dirección de Educación", estado: "En Proceso", prioridad: "Media" },
    { id: "EXP-2026-0034", fecha: "2026-07-25", titular: "Dirección de Educación", dni: "—", tipo: "Adhesión a Programa Nacional de Educación", pilar: "Educación", area: "Dirección de Educación", estado: "Pendiente", prioridad: "Normal" }
  ],
  reclamos: [
    { id: "INC-1092", fecha: "2026-08-01", barrio: "Barrio Lomas del Paraná", tipo: "Alumbrado Público", detalle: "Reemplazo de luminaria en Av. Nahuel Huapi y Suiza", estado: "Asignado", urgencia: "Media" },
    { id: "INC-1091", fecha: "2026-07-31", barrio: "Centro", tipo: "Conservación de Vía Pública", detalle: "Reparación de calzada frente al Centro Cultural", estado: "En Curso", urgencia: "Alta" },
    { id: "INC-1090", fecha: "2026-07-30", barrio: "Barrio 130 Viviendas", tipo: "Mantenimiento Espacios Verdes", detalle: "Desmalezamiento y limpieza en plazoleta", estado: "Resuelto", urgencia: "Baja" }
  ],
  // Padrón Unificado de Personas y Establecimientos.
  // Privacidad por diseño: solo códigos seudónimos, zona, categoría y situación.
  // No se almacenan nombres, DNI/CUIT, domicilios exactos, partidas ni montos.
  padron: [
    { codigo: "VE-0001", tipo: "Persona", zona: "Centro", categoria: "Persona física", estado: "Al día" },
    { codigo: "VE-0002", tipo: "Persona", zona: "Norte", categoria: "Persona física", estado: "Regularización" },
    { codigo: "VE-0003", tipo: "Persona", zona: "Sur", categoria: "Persona física", estado: "Al día" },
    { codigo: "VE-0004", tipo: "Persona", zona: "Este", categoria: "Persona física", estado: "Vencido" },
    { codigo: "VE-0005", tipo: "Persona", zona: "Oeste", categoria: "Persona física", estado: "Al día" },
    { codigo: "VE-0006", tipo: "Persona", zona: "Centro", categoria: "Persona física", estado: "Al día" },
    { codigo: "VE-0007", tipo: "Persona", zona: "Norte", categoria: "Persona física", estado: "Al día" },
    { codigo: "VE-0008", tipo: "Persona", zona: "Sur", categoria: "Persona física", estado: "Regularización" },
    { codigo: "EST-0001", tipo: "Comercio", zona: "Centro", categoria: "Gastronomía", estado: "Al día" },
    { codigo: "EST-0002", tipo: "Comercio", zona: "Sur", categoria: "Retail", estado: "Vencido" },
    { codigo: "EST-0003", tipo: "Comercio", zona: "Norte", categoria: "Servicios", estado: "Al día" },
    { codigo: "EST-0004", tipo: "Comercio", zona: "Este", categoria: "Taller", estado: "Regularización" },
    { codigo: "EST-0005", tipo: "Educación", zona: "Oeste", categoria: "Nivel primario", estado: "Al día" },
    { codigo: "EST-0006", tipo: "Salud", zona: "Centro", categoria: "Centro de salud", estado: "Al día" },
    { codigo: "ORG-0001", tipo: "Organización", zona: "Centro", categoria: "Asociación civil", estado: "Regularización" }
  ],
  accesos: [],
  accesoInterno: { activo: false, rol: null, motivo: null, inicio: null },
  patrimonio: [
    { id: "PAT-0041", categoria: "Parque Automotor / Maquinaria", descripcion: "Motoniveladora New Holland RG170", dependencia: "Corralón Municipal", custodio: "Legajo 1042", estado: "Operativo" },
    { id: "PAT-0042", categoria: "Parque Automotor / Maquinaria", descripcion: "Camión Volcador Mercedes Benz 1624", dependencia: "Corralón Municipal", custodio: "Legajo 1088", estado: "Operativo" },
    { id: "PAT-0043", categoria: "Bien Inmueble Municipal", descripcion: "Edificio Central Municipal y Anexos", dependencia: "Secretaría General", custodio: "Intendencia Municipal", estado: "En Custodia" },
    { id: "PAT-0044", categoria: "Equipamiento Informático / Oficina", descripcion: "Servidor Central de Base de Datos Municipal", dependencia: "Cómputos e Informática", custodio: "Legajo 2001", estado: "Operativo" }
  ],
  gobierno: {
    roles: [
      {
        nombre: "Intendente", ambito: "Ejecutivo", tipo: "Dirección política", icono: "fa-user-tie",
        mision: "Conducir la gestión, fijar prioridades y rendir cuentas ante la ciudadanía y el Concejo.",
        decide: "Prioridades de gobierno, decretos y remisión de proyectos al Concejo.",
        controla: "Auditorías, balances y cumplimiento del plan de gobierno.",
        herramienta: "Pilares y Control de Gestión",
        indicador: "Plan de gobierno cumplido y rendición en plazo."
      },
      {
        nombre: "Secretaría General", ambito: "Ejecutivo", tipo: "Conducción", icono: "fa-building",
        mision: "Coordinar la administración general, el registro y la atención ciudadana.",
        decide: "Derivaciones, prioridades administrativas y comunicación institucional.",
        controla: "Trazabilidad de expedientes y cumplimiento de plazos.",
        herramienta: "Expedientes y Atención a la Ciudadanía",
        indicador: "Expedientes derivados en plazo."
      },
      {
        nombre: "Secretaría de Hacienda", ambito: "Ejecutivo", tipo: "Conducción", icono: "fa-coins",
        mision: "Ser autoridad de aplicación del presupuesto y del circuito del gasto.",
        decide: "Imputación, compromiso, orden de pago y balances.",
        controla: "Ejecución presupuestaria y legalidad del gasto.",
        herramienta: "Administración Financiera",
        indicador: "Gasto con circuito completo."
      },
      {
        nombre: "Contaduría General", ambito: "Ejecutivo", tipo: "Administración", icono: "fa-calculator",
        mision: "Registrar los actos económicos y resguardar la legalidad contable.",
        decide: "Imputación contable y ajustes de registro.",
        controla: "Balances, conciliaciones y consistencia contable.",
        herramienta: "Finanzas",
        indicador: "Diferencias contables iguales a cero."
      },
      {
        nombre: "Tesorería", ambito: "Ejecutivo", tipo: "Administración", icono: "fa-vault",
        mision: "Custodiar los fondos municipales y ejecutar los pagos autorizados.",
        decide: "Pagos conformes a la orden de pago emitida.",
        controla: "Conciliación bancaria y arqueos de caja.",
        herramienta: "Finanzas",
        indicador: "Conciliación diaria sin diferencias."
      },
      {
        nombre: "Compras y Contrataciones", ambito: "Ejecutivo", tipo: "Administración", icono: "fa-file-signature",
        mision: "Administrar proveedores, licitaciones y órdenes de compra.",
        decide: "Modalidad de compra, pliego y propuesta de adjudicación.",
        controla: "Registro de proveedores y cumplimiento contractual.",
        herramienta: "Compras",
        indicador: "Licitaciones publicadas en plazo."
      },
      {
        nombre: "Rentas", ambito: "Ejecutivo", tipo: "Administración", icono: "fa-receipt",
        mision: "Administrar el padrón, la liquidación y la cobranza de tasas.",
        decide: "Liquidación y planes de pago dentro de la ordenanza vigente.",
        controla: "Morosidad, cobrabilidad y libre deuda.",
        herramienta: "Tributario",
        indicador: "Cobrabilidad y morosidad bajo meta."
      },
      {
        nombre: "Obras Públicas", ambito: "Ejecutivo", tipo: "Operación", icono: "fa-helmet-safety",
        mision: "Planificar, ejecutar y controlar la obra pública municipal.",
        decide: "Certificación de avance y recepción de obra.",
        controla: "Avance físico, calidad y cumplimiento del PAOP.",
        herramienta: "Obras y Patrimonio",
        indicador: "Obras en plazo y dentro del presupuesto."
      },
      {
        nombre: "Secretarías sustantivas", ambito: "Ejecutivo", tipo: "Conducción de pilar", icono: "fa-heart-pulse",
        mision: "Conducir las políticas de Salud, Educación, Seguridad y Desarrollo Social.",
        decide: "Prioridades de su pilar y afectación de los recursos aprobados.",
        controla: "Ejecución de programas, adhesiones y rendiciones.",
        herramienta: "Proyectos y Adhesiones",
        indicador: "Adhesiones vigentes con rendición al día."
      },
      {
        nombre: "Patrimonio y Depósito", ambito: "Ejecutivo", tipo: "Administración", icono: "fa-boxes-stacked",
        mision: "Custodiar los bienes municipales y mantener el inventario actualizado.",
        decide: "Altas, bajas, asignación de custodio y destino de bienes.",
        controla: "Inventario, stock y consumo.",
        herramienta: "Patrimonio",
        indicador: "Bienes inventariados con custodio formal."
      },
      {
        nombre: "Recursos Humanos", ambito: "Ejecutivo", tipo: "Habilitador", icono: "fa-users",
        mision: "Administrar legajos, perfiles, asistencia y capacitación del personal.",
        decide: "Asignación de funciones y cobertura de perfiles.",
        controla: "Asistencia, capacitación y desempeño.",
        herramienta: "Gobierno y Roles",
        indicador: "Cobertura de perfiles críticos."
      },
      {
        nombre: "Modernización y Sistemas", ambito: "Ejecutivo", tipo: "Habilitador", icono: "fa-server",
        mision: "Sostener la plataforma, los datos y la interoperabilidad municipal.",
        decide: "Accesos, respaldos, versiones e integraciones.",
        controla: "Registro de auditoría y disponibilidad del sistema.",
        herramienta: "Transversal",
        indicador: "Disponibilidad y accesos auditados."
      },
      {
        nombre: "Asesoría Legal", ambito: "Ejecutivo", tipo: "Control preventivo", icono: "fa-file-contract",
        mision: "Resguardar la juridicidad de los actos administrativos.",
        decide: "Dictamen de legalidad y observaciones.",
        controla: "Actos observados y subsanaciones.",
        herramienta: "Expedientes",
        indicador: "Actos sin observación legal."
      },
      {
        nombre: "Mesa de Entradas", ambito: "Ejecutivo", tipo: "Operación", icono: "fa-inbox",
        mision: "Registrar, caratular y derivar las actuaciones municipales.",
        decide: "Derivación, pases y archivo.",
        controla: "Pases confirmados y trazabilidad del expediente.",
        herramienta: "Expedientes",
        indicador: "Expedientes con trazabilidad completa."
      },
      {
        nombre: "Atención a la Ciudadanía", ambito: "Ejecutivo", tipo: "Operación", icono: "fa-headset",
        mision: "Atender consultas, turnos y reclamos de la ciudadanía.",
        decide: "Respuesta de primer nivel y derivación.",
        controla: "Tiempos de respuesta y satisfacción.",
        herramienta: "Portal e Incidencias",
        indicador: "Tiempo de respuesta bajo meta."
      },
      {
        nombre: "Concejo Deliberante", ambito: "Legislativo", tipo: "Cuerpo colegiado", icono: "fa-gavel",
        mision: "Normar, aprobar el presupuesto y controlar políticamente al Ejecutivo.",
        decide: "Ordenanzas, presupuesto, tarifaria y moratorias.",
        controla: "Ejecución del Ejecutivo y rendición de cuentas.",
        herramienta: "Ordenanzas y resoluciones",
        indicador: "Normas sancionadas en plazo."
      },
      {
        nombre: "Presidencia del Concejo", ambito: "Legislativo", tipo: "Conducción", icono: "fa-chair",
        mision: "Conducir el cuerpo y ordenar el debate legislativo.",
        decide: "Orden del día y prioridades de tratamiento.",
        controla: "Cumplimiento del reglamento interno.",
        herramienta: "Reglamento del Concejo",
        indicador: "Sesiones y dictámenes en plazo."
      },
      {
        nombre: "Concejales", ambito: "Legislativo", tipo: "Representación", icono: "fa-user-pen",
        mision: "Representar a la ciudadanía, presentar iniciativas y ejercer el control.",
        decide: "Voto, proyectos y pedidos de informe.",
        controla: "Actos del Ejecutivo y respuesta a pedidos de informe.",
        herramienta: "Proyectos y pedidos de informe",
        indicador: "Iniciativas y pedidos respondidos."
      },
      {
        nombre: "Comisión de Hacienda y Presupuesto", ambito: "Legislativo", tipo: "Comisión", icono: "fa-chart-pie",
        mision: "Dictaminar el presupuesto, la ejecución y los balances.",
        decide: "Dictamen previo a la sanción del Concejo.",
        controla: "Gastos, balances y desvíos presupuestarios.",
        herramienta: "Dictamen",
        indicador: "Dictamen emitido en plazo."
      },
      {
        nombre: "Comisión de Legislación", ambito: "Legislativo", tipo: "Comisión", icono: "fa-book",
        mision: "Dictaminar la normativa y resguardar su compatibilidad jurídica.",
        decide: "Dictamen de ordenanzas, código y carta orgánica.",
        controla: "Juridicidad y coherencia normativa.",
        herramienta: "Dictamen",
        indicador: "Normas compatibles sin observaciones."
      },
      {
        nombre: "Comisión de Obras y Servicios", ambito: "Legislativo", tipo: "Comisión", icono: "fa-road",
        mision: "Dictaminar el PAOP, las licitaciones y los servicios públicos.",
        decide: "Dictamen de obras y contrataciones.",
        controla: "Avance de obras y calidad del servicio.",
        herramienta: "Dictamen",
        indicador: "Obras aprobadas y controladas."
      },
      {
        nombre: "Comisión de Control y Auditoría", ambito: "Legislativo", tipo: "Comisión", icono: "fa-magnifying-glass-chart",
        mision: "Seguir las auditorías y los informes de control.",
        decide: "Informes y requerimientos de seguimiento.",
        controla: "Cumplimiento y cierre de observaciones.",
        herramienta: "Informe",
        indicador: "Observaciones cerradas."
      },
      {
        nombre: "Secretaría del Concejo", ambito: "Legislativo", tipo: "Administración", icono: "fa-clipboard-list",
        mision: "Registrar, publicar y resguardar los actos del Concejo.",
        decide: "Registro y orden de publicidad de los actos.",
        controla: "Publicidad de actas y resoluciones.",
        herramienta: "Actas y resoluciones",
        indicador: "Actas publicadas en plazo."
      },
      {
        nombre: "Auditoría Interna", ambito: "Control", tipo: "Control interno", icono: "fa-magnifying-glass",
        mision: "Controlar los procesos antes, durante y después de su ejecución.",
        decide: "Observaciones, alcance y seguimiento.",
        controla: "Cumplimiento normativo y cierre de observaciones.",
        herramienta: "Auditoría",
        indicador: "Observaciones cerradas sobre formuladas."
      },
      {
        nombre: "Comisión Auditora Externa", ambito: "Control", tipo: "Control independiente", icono: "fa-user-shield",
        mision: "Auditar de forma independiente y rotativa la transición y la gestión.",
        decide: "Alcance y metodología de la auditoría.",
        controla: "Transición, gestión y rendición de cuentas.",
        herramienta: "Acta de auditoría",
        indicador: "Informe de auditoría emitido."
      },
      {
        nombre: "Tribunal de Cuentas (HTCM)", ambito: "Control", tipo: "Control externo", icono: "fa-building-shield",
        mision: "Ejercer el control externo de la rendición de cuentas municipal.",
        decide: "Observaciones y requerimientos de subsanación.",
        controla: "Rendición completa y cumplimiento normativo.",
        herramienta: "Rendición de cuentas",
        indicador: "Rendición completa y en plazo."
      },
      {
        nombre: "Ciudadanía", ambito: "Control", tipo: "Control social", icono: "fa-users-viewfinder",
        mision: "Ejercer el control social mediante el acceso a la información pública.",
        decide: "Consulta, reclamo y participación.",
        controla: "Publicación, acceso y respuesta municipal.",
        herramienta: "Portal público",
        indicador: "Acceso efectivo a la información."
      }
    ],
    cadenas: [
      {
        nombre: "Ingresos", icono: "fa-coins", dueno: "Rentas y Tesorería", control: "Contaduría y Auditoría",
        pasos: ["Padrón", "Liquidación", "Cobro", "Conciliación", "Libre deuda"],
        foco: "Padrón depurado, liquidación automática, cobro digital y conciliación diaria."
      },
      {
        nombre: "Gastos", icono: "fa-money-check-dollar", dueno: "Hacienda, Compras y Tesorería", control: "Contaduría, Auditoría y HTCM",
        pasos: ["Reserva", "Compromiso", "Devengado", "Orden de pago", "Rendición"],
        foco: "Reserva previa, compra competitiva, devengado contra recepción y pago conciliado."
      },
      {
        nombre: "Patrimonio", icono: "fa-boxes-stacked", dueno: "Patrimonio y áreas usuarias", control: "Contaduría y Auditoría",
        pasos: ["Alta", "Custodio", "Uso", "Mantenimiento", "Baja o remate"],
        foco: "Inventario único, custodio formal, mantenimiento preventivo y bajas normadas."
      }
    ],
    controles: [
      {
        nombre: "Control interno", icono: "fa-diagram-project", ejecuta: "Contaduría, Tesorería y Auditoría Interna",
        verifica: "Legalidad, imputación, conciliación y consistencia de los registros."
      },
      {
        nombre: "Control externo", icono: "fa-building-shield", ejecuta: "HTCM y auditoría independiente",
        verifica: "Rendición de cuentas y cumplimiento de la normativa vigente."
      },
      {
        nombre: "Control político", icono: "fa-gavel", ejecuta: "Concejo Deliberante",
        verifica: "Presupuesto, ordenanzas, ejecución y pedidos de informe."
      },
      {
        nombre: "Control social", icono: "fa-users-viewfinder", ejecuta: "Personas y organizaciones con obligaciones municipales y otras organizaciones",
        verifica: "Publicación, acceso a la información y control social."
      }
    ],
    raci: [
      { proceso: "Presupuesto", r: "Hacienda y Contaduría", a: "Intendente", c: "Concejo y áreas", i: "Auditoría" },
      { proceso: "Circuito del gasto", r: "Área solicitante, Compras y Tesorería", a: "Hacienda", c: "Contaduría", i: "Auditoría y Concejo" },
      { proceso: "Ingresos y cobranza", r: "Rentas y Tesorería", a: "Hacienda", c: "Concejo (normas)", i: "Auditoría" },
      { proceso: "Compras y licitaciones", r: "Compras", a: "Hacienda", c: "Comisión evaluadora", i: "Concejo y Auditoría" },
      { proceso: "Patrimonio", r: "Patrimonio y área custodio", a: "Hacienda", c: "Contaduría", i: "Auditoría" },
      { proceso: "Expedientes", r: "Mesa de Entradas y área", a: "Secretaría General", c: "Asesoría Legal", i: "Auditoría" },
      { proceso: "Rendición de cuentas", r: "Hacienda y Contaduría", a: "Intendente", c: "Auditoría Interna", i: "Concejo y HTCM" },
      { proceso: "Auditoría", r: "Auditoría Interna y Externa", a: "Concejo", c: "Hacienda", i: "Intendente y HTCM" },
      { proceso: "Ordenanzas", r: "Concejal y comisión", a: "Concejo", c: "Ejecutivo", i: "Ciudadanía" }
    ],
    fases: [
      {
        fase: "Fase 0", titulo: "Ordenar y habilitar", plazo: "0 a 60 días",
        detalle: "Diagnóstico, Ordenanza de Cuentas Claras, comisión auditora, matriz RACI y calendario de rendición."
      },
      {
        fase: "Fase 1", titulo: "Base operativa", plazo: "61 a 100 días",
        detalle: "Expediente único, gasto en cuatro etapas, padrón consolidado, RBAC y tablero interno."
      },
      {
        fase: "Fase 2", titulo: "Transparencia", plazo: "101 a 180 días",
        detalle: "Portal público, dashboard de ingresos y egresos, QR de validación, compras y patrimonio."
      },
      {
        fase: "Fase 3", titulo: "Optimización", plazo: "181 a 365 días",
        detalle: "Organigrama por procesos, perfiles y capacitación, indicadores por rol, analítica e interoperabilidad."
      },
      {
        fase: "Fase 4", titulo: "Consolidación", plazo: "Año 2",
        detalle: "Auditoría continua, rendición al HTCM, carta orgánica, gobierno abierto y evaluación anual por pilar."
      }
    ]
  }
};

// Control de Navegación
function initNavigation() {
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.page-section');
  const pageTitle = document.getElementById('current-page-title');

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('data-target');

      links.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      sections.forEach(sec => {
        if (sec.id === targetId) {
          sec.classList.add('active');
        } else {
          sec.classList.remove('active');
        }
      });

      const navText = link.querySelector('span:not(.nav-icon)').textContent;
      if (pageTitle) pageTitle.textContent = navText;
    });
  });
}

function renderInitialData() {
  renderPilares();
  renderGobierno();
  renderTramites();
  renderProyectos();
  renderReclamos();
  renderPadron();
  renderPatrimonio();
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function getPilarBadgeClass(pilar) {
  switch (pilar) {
    case 'Cuentas claras': return 'badge-success';
    case 'Salud': return 'badge-danger';
    case 'Seguridad': return 'badge-info';
    case 'Educación': return 'badge-warning';
    default: return 'badge-info';
  }
}

function getProyectoBadgeClass(estado) {
  switch (estado) {
    case 'Aprobado':
    case 'Cerrado':
      return 'badge-success';
    case 'En ejecución':
    case 'En rendición':
      return 'badge-info';
    case 'Adhesión presentada':
    case 'En evaluación':
    case 'Identificado':
      return 'badge-warning';
    case 'Observado':
      return 'badge-danger';
    default:
      return 'badge-info';
  }
}

function renderPilares() {
  const container = document.getElementById('pillar-cards-container');
  renderPilaresDashboard();
  if (!container) return;

  container.innerHTML = db.pilares.map(p => {
    const expedientes = db.tramites.filter(t => t.pilar === p.nombre).length;
    const proyectos = db.proyectos.filter(pr => pr.pilar === p.nombre);
    const avance = proyectos.length
      ? Math.round(proyectos.reduce((sum, pr) => sum + Number(pr.avance || 0), 0) / proyectos.length)
      : 0;

    const proyectosHtml = proyectos.slice(0, 3).map(pr => `
      <li class="pillar-project-item">
        <div>
          <strong>${escapeHtml(pr.nombre)}</strong>
          <small>${escapeHtml(pr.jurisdiccion)} • ${escapeHtml(pr.organismo)}</small>
        </div>
        <span class="badge ${getProyectoBadgeClass(pr.estado)}">${escapeHtml(pr.estado)}</span>
      </li>
    `).join('');

    return `
      <article class="pillar-summary-card" style="border-top-color:${p.color};">
        <div class="pillar-summary-header">
          <div class="pillar-summary-icon" style="background:${p.colorBg}; color:${p.color};">
            <i class="fa-solid ${p.icono}"></i>
          </div>
          <div>
            <h3>${escapeHtml(p.nombre)}</h3>
            <p>${escapeHtml(p.descripcion)}</p>
          </div>
        </div>

        <div class="pillar-kpi-row">
          <div class="pillar-kpi"><strong>${expedientes}</strong><span>Expedientes</span></div>
          <div class="pillar-kpi"><strong>${proyectos.length}</strong><span>Proyectos</span></div>
          <div class="pillar-kpi"><strong>${avance}%</strong><span>Avance</span></div>
        </div>

        <div class="pillar-progress">
          <div class="pillar-progress-label"><span>Avance de proyectos</span><span>${avance}%</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:${avance}%; background:${p.color};"></div></div>
        </div>

        <div class="pillar-coverage">
          ${p.cobertura.map(c => `<span class="badge badge-info">${escapeHtml(c)}</span>`).join('')}
        </div>

        <div class="pillar-projects">
          <h4>Proyectos y adhesiones</h4>
          ${proyectosHtml ? `<ul>${proyectosHtml}</ul>` : `<p class="empty-note">Sin proyectos registrados.</p>`}
        </div>

        <div class="pillar-card-footer">
          <span class="pillar-indicator"><i class="fa-solid fa-bullseye"></i> ${escapeHtml(p.indicador)}</span>
          <button class="btn btn-outline" style="padding:0.35rem 0.7rem; font-size:0.75rem;" onclick="verProyectosPilar('${escapeHtml(p.nombre)}')">Ver proyectos</button>
        </div>
      </article>
    `;
  }).join('');
}

function renderPilaresDashboard() {
  const container = document.getElementById('pillar-dashboard-container');
  if (!container) return;

  container.innerHTML = db.pilares.map(p => {
    const expedientes = db.tramites.filter(t => t.pilar === p.nombre).length;
    const proyectos = db.proyectos.filter(pr => pr.pilar === p.nombre);
    const avance = proyectos.length
      ? Math.round(proyectos.reduce((sum, pr) => sum + Number(pr.avance || 0), 0) / proyectos.length)
      : 0;

    return `
      <div class="pillar-dashboard-item" style="border-left-color:${p.color};">
        <div class="pillar-dashboard-head">
          <span class="pillar-dashboard-icon" style="background:${p.colorBg}; color:${p.color};"><i class="fa-solid ${p.icono}"></i></span>
          <strong>${escapeHtml(p.nombre)}</strong>
        </div>
        <div class="pillar-dashboard-metrics">
          <div><strong>${expedientes}</strong><span>Expedientes</span></div>
          <div><strong>${proyectos.length}</strong><span>Proyectos</span></div>
          <div><strong>${avance}%</strong><span>Avance</span></div>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${avance}%; background:${p.color};"></div></div>
      </div>
    `;
  }).join('');
}

function getAmbitoClass(ambito) {
  switch (ambito) {
    case 'Legislativo': return 'role-legislativo';
    case 'Control': return 'role-control';
    default: return 'role-ejecutivo';
  }
}

function renderGobierno() {
  renderRoles('Todos');
  renderCadenas();
  renderControles();
  renderRACI();
  renderFases();
}

function renderRoles(filtro = 'Todos') {
  const container = document.getElementById('roles-container');
  const counter = document.getElementById('roles-count');
  if (!container) return;

  const roles = db.gobierno.roles.filter(r => filtro === 'Todos' || r.ambito === filtro);
  if (counter) counter.textContent = `Mostrando ${roles.length} de ${db.gobierno.roles.length} roles`;

  container.innerHTML = roles.map(r => `
    <article class="role-card ${getAmbitoClass(r.ambito)}">
      <div class="role-card-head">
        <span class="role-icon"><i class="fa-solid ${r.icono}"></i></span>
        <div>
          <h4>${escapeHtml(r.nombre)}</h4>
          <span class="role-scope">${escapeHtml(r.ambito)} • ${escapeHtml(r.tipo)}</span>
        </div>
      </div>
      <p class="role-mission">${escapeHtml(r.mision)}</p>
      <dl class="role-details">
        <div><dt>Decide</dt><dd>${escapeHtml(r.decide)}</dd></div>
        <div><dt>Controla</dt><dd>${escapeHtml(r.controla)}</dd></div>
        <div><dt>Herramienta</dt><dd>${escapeHtml(r.herramienta)}</dd></div>
        <div><dt>Indicador</dt><dd>${escapeHtml(r.indicador)}</dd></div>
      </dl>
    </article>
  `).join('');
}

function renderCadenas() {
  const container = document.getElementById('cadenas-container');
  if (!container) return;

  container.innerHTML = db.gobierno.cadenas.map(c => `
    <article class="chain-card">
      <div class="chain-head">
        <h4><i class="fa-solid ${c.icono}"></i> ${escapeHtml(c.nombre)}</h4>
      </div>
      <div class="chain-steps">
        ${c.pasos.map((paso, index) => `
          <span class="chain-step">${escapeHtml(paso)}</span>
          ${index < c.pasos.length - 1 ? '<span class="chain-arrow"><i class="fa-solid fa-chevron-right"></i></span>' : ''}
        `).join('')}
      </div>
      <div class="chain-meta">
        <strong>Dueño funcional:</strong> ${escapeHtml(c.dueno)}<br>
        <strong>Control:</strong> ${escapeHtml(c.control)}<br>
        ${escapeHtml(c.foco)}
      </div>
    </article>
  `).join('');
}

function renderControles() {
  const container = document.getElementById('controles-container');
  if (!container) return;

  container.innerHTML = db.gobierno.controles.map(c => `
    <article class="control-card">
      <span class="control-icon"><i class="fa-solid ${c.icono}"></i></span>
      <h4>${escapeHtml(c.nombre)}</h4>
      <p><strong>Ejerce:</strong> ${escapeHtml(c.ejecuta)}</p>
      <p><strong>Verifica:</strong> ${escapeHtml(c.verifica)}</p>
    </article>
  `).join('');
}

function renderRACI() {
  const tbody = document.getElementById('raci-body');
  if (!tbody) return;

  tbody.innerHTML = db.gobierno.raci.map(row => `
    <tr>
      <td><strong>${escapeHtml(row.proceso)}</strong></td>
      <td>${escapeHtml(row.r)}</td>
      <td><span class="raci-a">${escapeHtml(row.a)}</span></td>
      <td>${escapeHtml(row.c)}</td>
      <td>${escapeHtml(row.i)}</td>
    </tr>
  `).join('');
}

function renderFases() {
  const container = document.getElementById('fases-container');
  if (!container) return;

  container.innerHTML = db.gobierno.fases.map(f => `
    <article class="timeline-item">
      <span class="timeline-phase">${escapeHtml(f.fase)}</span>
      <h4>${escapeHtml(f.titulo)}</h4>
      <span class="timeline-window">${escapeHtml(f.plazo)}</span>
      <p>${escapeHtml(f.detalle)}</p>
    </article>
  `).join('');
}

function renderProyectos(data = db.proyectos) {
  const tbody = document.getElementById('table-proyectos-body');
  if (!tbody) return;

  if (data.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;">No se encontraron proyectos o adhesiones con los filtros seleccionados.</td></tr>`;
    return;
  }

  tbody.innerHTML = data.map(pr => `
    <tr>
      <td><strong>${escapeHtml(pr.id)}</strong></td>
      <td><span class="badge ${getPilarBadgeClass(pr.pilar)}">${escapeHtml(pr.pilar)}</span></td>
      <td>
        ${escapeHtml(pr.nombre)}
        <br><small style="color:var(--text-muted);">${escapeHtml(pr.organismo)}</small>
      </td>
      <td>${escapeHtml(pr.jurisdiccion)}</td>
      <td>${escapeHtml(pr.responsable)}</td>
      <td>
        <div class="table-progress-track"><div class="table-progress-fill" style="width:${Number(pr.avance) || 0}%;"></div></div>
        <small style="color:var(--text-muted);">${Number(pr.avance) || 0}%</small>
      </td>
      <td><span class="badge ${getProyectoBadgeClass(pr.estado)}">${escapeHtml(pr.estado)}</span></td>
      <td>
        <button class="btn btn-outline" style="padding:0.3rem 0.6rem; font-size:0.75rem;" onclick="verProyecto('${escapeHtml(pr.id)}')">Ver Ficha</button>
      </td>
    </tr>
  `).join('');
}

function renderTramites(data = db.tramites) {
  const tbody = document.getElementById('table-tramites-body');
  if (!tbody) return;

  if (data.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;">No se encontraron registros de expedientes.</td></tr>`;
    return;
  }

  tbody.innerHTML = data.map(t => `
    <tr>
      <td><strong>${escapeHtml(t.id)}</strong></td>
      <td>${escapeHtml(t.fecha)}</td>
      <td>${escapeHtml(t.titular)}<br><small class="masked-note">Doc.: ${t.dni === 'reservado' ? '••.•••.••• (reservado)' : '—'}</small></td>
      <td>${escapeHtml(t.tipo)}</td>
      <td><span class="badge ${getPilarBadgeClass(t.pilar)}">${escapeHtml(t.pilar)}</span></td>
      <td>${escapeHtml(t.area)}</td>
      <td><span class="badge ${getBadgeClass(t.estado)}">${escapeHtml(t.estado)}</span></td>
      <td>
        <button class="btn btn-outline" style="padding:0.3rem 0.6rem; font-size:0.75rem;" onclick="verTramite('${escapeHtml(t.id)}')">Ver Ficha</button>
      </td>
    </tr>
  `).join('');
}

function renderReclamos(data = db.reclamos) {
  const tbody = document.getElementById('table-reclamos-body');
  if (!tbody) return;

  tbody.innerHTML = data.map(r => `
    <tr>
      <td><strong>${escapeHtml(r.id)}</strong></td>
      <td>${escapeHtml(r.fecha)}</td>
      <td>${escapeHtml(r.barrio)}</td>
      <td>${escapeHtml(r.tipo)}</td>
      <td style="max-width:250px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(r.detalle)}</td>
      <td><span class="badge ${getBadgeClass(r.estado)}">${escapeHtml(r.estado)}</span></td>
      <td>
        <button class="btn btn-outline" style="padding:0.3rem 0.6rem; font-size:0.75rem;" onclick="resolverReclamo('${escapeHtml(r.id)}')">Asignar / Resolver</button>
      </td>
    </tr>
  `).join('');
}

function getPadronBadgeClass(estado) {
  switch (estado) {
    case 'Al día': return 'badge-success';
    case 'Regularización': return 'badge-warning';
    case 'Vencido': return 'badge-danger';
    default: return 'badge-info';
  }
}

function fechaHoraActual() {
  return new Date().toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short' });
}

function renderPadron(data = db.padron) {
  const total = db.padron.length;
  const alDia = db.padron.filter(p => p.estado === 'Al día').length;
  const regularizacion = db.padron.filter(p => p.estado === 'Regularización').length;
  const vencidos = db.padron.filter(p => p.estado === 'Vencido').length;
  const establecimientos = db.padron.filter(p => p.tipo !== 'Persona').length;
  const porcentaje = total ? Math.round((alDia / total) * 100) : 0;

  const stats = document.getElementById('padron-stats');
  if (stats) {
    const tarjetas = [
      { titulo: 'Empadronados', valor: total, detalle: 'Registros seudonimizados', icono: 'fa-address-book', color: 'var(--primary)', fondo: 'var(--primary-light)' },
      { titulo: 'Personas', valor: total - establecimientos, detalle: 'Personas físicas', icono: 'fa-user', color: 'var(--secondary)', fondo: 'rgba(180, 155, 232, 0.15)' },
      { titulo: 'Establecimientos', valor: establecimientos, detalle: 'Comercios, educación, salud y organizaciones', icono: 'fa-store', color: 'var(--accent)', fondo: 'var(--accent-light)' },
      { titulo: 'Al día', valor: `${porcentaje}%`, detalle: `${alDia} de ${total} registros`, icono: 'fa-circle-check', color: '#5FC493', fondo: 'rgba(95, 196, 147, 0.15)' },
      { titulo: 'En regularización', valor: regularizacion, detalle: 'Planes vigentes', icono: 'fa-hourglass-half', color: 'var(--accent)', fondo: 'var(--accent-light)' },
      { titulo: 'Vencidos', valor: vencidos, detalle: 'Sin plan activo', icono: 'fa-triangle-exclamation', color: 'var(--danger)', fondo: 'rgba(224, 122, 99, 0.15)' }
    ];
    stats.innerHTML = tarjetas.map(t => `
      <article class="padron-stat">
        <span class="padron-stat-icon" style="color:${t.color}; background:${t.fondo};"><i class="fa-solid ${t.icono}"></i></span>
        <div>
          <div class="padron-stat-title">${escapeHtml(t.titulo)}</div>
          <div class="padron-stat-value">${escapeHtml(t.valor)}</div>
          <div class="padron-stat-detail">${escapeHtml(t.detalle)}</div>
        </div>
      </article>
    `).join('');
  }

  const tbody = document.getElementById('table-padron-body');
  if (tbody) {
    if (data.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" class="empty-row">No se encontraron registros con los filtros seleccionados.</td></tr>`;
    } else {
      tbody.innerHTML = data.map(p => `
        <tr>
          <td><strong>${escapeHtml(p.codigo)}</strong><br><small class="masked-note">seudónimo</small></td>
          <td>${escapeHtml(p.tipo)}</td>
          <td>${escapeHtml(p.zona)}</td>
          <td>${escapeHtml(p.categoria)}</td>
          <td><span class="badge ${getPadronBadgeClass(p.estado)}">${escapeHtml(p.estado)}</span></td>
          <td>
            <button class="btn btn-outline" style="padding:0.3rem 0.6rem; font-size:0.75rem;" onclick="verFichaPadron('${escapeHtml(p.codigo)}')">Ver ficha</button>
          </td>
        </tr>
      `).join('');
    }
  }

  const estado = document.getElementById('padron-acceso-estado');
  if (estado) {
    estado.innerHTML = db.accesoInterno.activo
      ? `<span class="badge badge-warning"><i class="fa-solid fa-lock-open"></i> Acceso interno: ${escapeHtml(db.accesoInterno.rol)}</span>`
      : `<span class="badge badge-success"><i class="fa-solid fa-lock"></i> Vista pública</span>`;
  }

  const audit = document.getElementById('auditoria-padron-body');
  if (audit) {
    audit.innerHTML = db.accesos.length === 0
      ? `<tr><td colspan="5" class="empty-row">Sin accesos internos registrados en esta sesión.</td></tr>`
      : db.accesos.map(a => `
        <tr>
          <td>${escapeHtml(a.fecha)}</td>
          <td>${escapeHtml(a.rol)}</td>
          <td>${escapeHtml(a.motivo)}</td>
          <td>${escapeHtml(a.registros)}</td>
          <td><span class="badge ${a.resultado.startsWith('Habilitado') ? 'badge-warning' : a.resultado.startsWith('Cerrado') ? 'badge-info' : 'badge-success'}">${escapeHtml(a.resultado)}</span></td>
        </tr>
      `).join('');
  }

  const resumen = document.getElementById('stat-padron-al-dia');
  if (resumen) resumen.textContent = `${porcentaje}%`;
}

function renderPatrimonio(data = db.patrimonio) {
  const tbody = document.getElementById('table-patrimonio-body');
  if (!tbody) return;

  tbody.innerHTML = data.map(p => `
    <tr>
      <td><strong>${escapeHtml(p.id)}</strong></td>
      <td>${escapeHtml(p.categoria)}</td>
      <td>${escapeHtml(p.descripcion)}</td>
      <td>${escapeHtml(p.dependencia)}</td>
      <td>${escapeHtml(p.custodio)}</td>
      <td><span class="badge ${p.estado === 'Operativo' || p.estado === 'En Custodia' ? 'badge-success' : 'badge-warning'}">${escapeHtml(p.estado)}</span></td>
      <td>
        <button class="btn btn-outline" style="padding:0.3rem 0.6rem; font-size:0.75rem;" onclick="verFichaPatrimonial('${escapeHtml(p.id)}')">Ficha Técnica</button>
      </td>
    </tr>
  `).join('');
}

function getBadgeClass(estado) {
  switch (estado) {
    case 'Aprobado':
    case 'Finalizado':
    case 'Resuelto':
      return 'badge-success';
    case 'En Proceso':
    case 'En Curso':
    case 'Asignado':
      return 'badge-info';
    case 'Pendiente':
      return 'badge-warning';
    default:
      return 'badge-info';
  }
}

function initModals() {
  const modalOverlays = document.querySelectorAll('.modal-overlay');
  const closeBtns = document.querySelectorAll('.modal-close');

  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      modalOverlays.forEach(mo => mo.classList.remove('open'));
    });
  });

  modalOverlays.forEach(mo => {
    mo.addEventListener('click', (e) => {
      if (e.target === mo) mo.classList.remove('open');
    });
  });
}

function openModal(id) {
  const target = document.getElementById(id);
  if (target) target.classList.add('open');
}

function closeModal(id) {
  const target = document.getElementById(id);
  if (target) target.classList.remove('open');
}

function filterTramites() {
  const q = (document.getElementById('search-tramite')?.value || '').toLowerCase();
  const pilar = document.getElementById('filter-pilar-tramite')?.value || '';

  const filtered = db.tramites.filter(t => {
    const matchesText =
      t.id.toLowerCase().includes(q) ||
      t.titular.toLowerCase().includes(q) ||
      t.tipo.toLowerCase().includes(q) ||
      t.pilar.toLowerCase().includes(q) ||
      t.area.toLowerCase().includes(q);
    const matchesPilar = !pilar || t.pilar === pilar;
    return matchesText && matchesPilar;
  });

  renderTramites(filtered);
}

function filterProyectos() {
  const q = (document.getElementById('search-proyecto')?.value || '').toLowerCase();
  const pilar = document.getElementById('filter-pilar-proyecto')?.value || '';
  const estado = document.getElementById('filter-estado-proyecto')?.value || '';

  const filtered = db.proyectos.filter(pr => {
    const matchesText =
      pr.id.toLowerCase().includes(q) ||
      pr.nombre.toLowerCase().includes(q) ||
      pr.organismo.toLowerCase().includes(q) ||
      pr.responsable.toLowerCase().includes(q);
    const matchesPilar = !pilar || pr.pilar === pilar;
    const matchesEstado = !estado || pr.estado === estado;
    return matchesText && matchesPilar && matchesEstado;
  });

  renderProyectos(filtered);
}

function filterPadron() {
  const q = (document.getElementById('search-padron')?.value || '').toLowerCase();
  const tipo = document.getElementById('filter-tipo-padron')?.value || '';
  const estado = document.getElementById('filter-estado-padron')?.value || '';

  const filtered = db.padron.filter(p => {
    const matchesText =
      p.codigo.toLowerCase().includes(q) ||
      p.zona.toLowerCase().includes(q) ||
      p.categoria.toLowerCase().includes(q) ||
      p.tipo.toLowerCase().includes(q);
    const matchesTipo = !tipo || p.tipo === tipo;
    const matchesEstado = !estado || p.estado === estado;
    return matchesText && matchesTipo && matchesEstado;
  });

  renderPadron(filtered);
}

function generarCodigoProyecto(pilar) {
  const prefijos = {
    'Cuentas claras': 'CC',
    'Salud': 'SAL',
    'Seguridad': 'SEG',
    'Educación': 'EDU'
  };
  const prefijo = prefijos[pilar] || 'GEN';
  let numero = db.proyectos.filter(pr => pr.pilar === pilar).length + 1;
  let codigo = `PROY-${prefijo}-${String(numero).padStart(3, '0')}`;

  while (db.proyectos.some(pr => pr.id === codigo)) {
    numero += 1;
    codigo = `PROY-${prefijo}-${String(numero).padStart(3, '0')}`;
  }

  return codigo;
}

function setupEventListeners() {
  const formTramite = document.getElementById('form-nuevo-tramite');
  if (formTramite) {
    formTramite.addEventListener('submit', (e) => {
      e.preventDefault();
      const pilar = document.getElementById('select-pilar-tramite').value;
      const nuevo = {
        id: `EXP-2026-00${db.tramites.length + 42}`,
        fecha: new Date().toISOString().split('T')[0],
        titular: document.getElementById('input-persona').value,
        dni: 'reservado',
        tipo: document.getElementById('select-tipo-tramite').value,
        pilar: pilar,
        area: document.getElementById('select-area-destino').value,
        estado: 'Pendiente',
        prioridad: 'Normal'
      };
      db.tramites.unshift(nuevo);
      renderTramites();
      renderPilares();
      closeModal('modal-tramite');
      alert(`Expediente ${nuevo.id} caratulado e ingresado al Registro Histórico.\nPilar: ${nuevo.pilar}\nAsignado a: ${nuevo.area}.`);
      formTramite.reset();
    });
  }

  const formProyecto = document.getElementById('form-nuevo-proyecto');
  if (formProyecto) {
    formProyecto.addEventListener('submit', (e) => {
      e.preventDefault();
      const pilar = document.getElementById('select-pilar-proyecto').value;
      const nuevo = {
        id: generarCodigoProyecto(pilar),
        pilar: pilar,
        nombre: document.getElementById('input-nombre-proyecto').value,
        jurisdiccion: document.getElementById('select-jurisdiccion-proyecto').value,
        organismo: document.getElementById('input-organismo-proyecto').value,
        responsable: document.getElementById('input-responsable-proyecto').value,
        estado: document.getElementById('select-estado-proyecto').value,
        avance: Number(document.getElementById('input-avance-proyecto').value) || 0,
        detalle: document.getElementById('input-detalle-proyecto').value
      };
      db.proyectos.unshift(nuevo);
      renderProyectos();
      renderPilares();
      closeModal('modal-proyecto');
      alert(`Proyecto ${nuevo.id} registrado bajo el pilar ${nuevo.pilar}.`);
      formProyecto.reset();
    });
  }

  const formReclamo = document.getElementById('form-nuevo-reclamo');
  if (formReclamo) {
    formReclamo.addEventListener('submit', (e) => {
      e.preventDefault();
      const nuevo = {
        id: `INC-${db.reclamos.length + 1093}`,
        fecha: new Date().toISOString().split('T')[0],
        barrio: document.getElementById('input-barrio').value,
        tipo: document.getElementById('select-tipo-reclamo').value,
        detalle: document.getElementById('input-detalle-reclamo').value,
        estado: 'Asignado',
        urgencia: 'Media'
      };
      db.reclamos.unshift(nuevo);
      renderReclamos();
      closeModal('modal-reclamo');
      alert(`Incidencia ${nuevo.id} asentada en el Registro Territorial.`);
      formReclamo.reset();
    });
  }

  const formPatrimonio = document.getElementById('form-nuevo-patrimonio');
  if (formPatrimonio) {
    formPatrimonio.addEventListener('submit', (e) => {
      e.preventDefault();
      const nuevo = {
        id: `PAT-00${db.patrimonio.length + 45}`,
        categoria: document.getElementById('select-categoria-patrimonio').value,
        descripcion: document.getElementById('input-descripcion-patrimonio').value,
        dependencia: document.getElementById('select-dependencia-patrimonio').value,
        custodio: document.getElementById('input-custodio-patrimonio').value,
        estado: 'Operativo'
      };
      db.patrimonio.unshift(nuevo);
      renderPatrimonio();
      closeModal('modal-patrimonio');
      alert(`Bien ${nuevo.id} registrado e inventariado. Responsable de custodia: ${nuevo.custodio}.`);
      formPatrimonio.reset();
    });
  }

  const searchTramite = document.getElementById('search-tramite');
  if (searchTramite) searchTramite.addEventListener('input', filterTramites);

  const filterPilarTramite = document.getElementById('filter-pilar-tramite');
  if (filterPilarTramite) filterPilarTramite.addEventListener('change', filterTramites);

  const searchProyecto = document.getElementById('search-proyecto');
  if (searchProyecto) searchProyecto.addEventListener('input', filterProyectos);

  const filterPilarProyecto = document.getElementById('filter-pilar-proyecto');
  if (filterPilarProyecto) filterPilarProyecto.addEventListener('change', filterProyectos);

  const filterEstadoProyecto = document.getElementById('filter-estado-proyecto');
  if (filterEstadoProyecto) filterEstadoProyecto.addEventListener('change', filterProyectos);

  const searchPadron = document.getElementById('search-padron');
  if (searchPadron) searchPadron.addEventListener('input', filterPadron);

  const filterTipoPadron = document.getElementById('filter-tipo-padron');
  if (filterTipoPadron) filterTipoPadron.addEventListener('change', filterPadron);

  const filterEstadoPadron = document.getElementById('filter-estado-padron');
  if (filterEstadoPadron) filterEstadoPadron.addEventListener('change', filterPadron);

  const formAcceso = document.getElementById('form-acceso-interno');
  if (formAcceso) {
    formAcceso.addEventListener('submit', (e) => {
      e.preventDefault();
      const rol = document.getElementById('select-rol-acceso').value;
      const motivo = document.getElementById('input-motivo-acceso').value.trim();
      if (!motivo) {
        alert('El motivo de la consulta es obligatorio.');
        return;
      }
      db.accesoInterno = { activo: true, rol, motivo, inicio: fechaHoraActual() };
      db.accesos.unshift({
        fecha: fechaHoraActual(),
        rol,
        motivo,
        registros: db.padron.length,
        resultado: 'Habilitado'
      });
      renderPadron();
      closeModal('modal-acceso-interno');
      formAcceso.reset();
      alert(`Acceso interno simulado habilitado para el rol «${rol}».\nLa consulta quedó registrada en la auditoría de la sesión.`);
    });
  }

  const roleFilter = document.getElementById('role-filter');
  if (roleFilter) {
    roleFilter.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-rol]');
      if (!btn) return;
      roleFilter.querySelectorAll('.role-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderRoles(btn.dataset.rol);
    });
  }
}

window.verTramite = function(id) {
  const t = db.tramites.find(item => item.id === id);
  if (t) {
    const doc = t.dni === 'reservado' ? '••.•••.••• (reservado)' : '—';
    alert(`REGISTRO DE EXPEDIENTE MUNICIPAL\nNro: ${t.id}\nFecha de Ingreso: ${t.fecha}\nPilar: ${t.pilar}\nTitular: ${t.titular}\nDocumento: ${doc}\nAsunto: ${t.tipo}\nDependencia Custodia: ${t.area}\nEstado Procedimental: ${t.estado}\n\nLos datos personales se muestran reservados. La identidad solo se consulta con rol habilitado y queda auditada.`);
  }
};

window.verProyecto = function(id) {
  const pr = db.proyectos.find(item => item.id === id);
  if (pr) {
    alert(`FICHA DE PROYECTO / ADHESIÓN\nMunicipalidad de Jardín América\n\nCódigo: ${pr.id}\nPilar: ${pr.pilar}\nProyecto: ${pr.nombre}\nJurisdicción: ${pr.jurisdiccion}\nOrganismo: ${pr.organismo}\nResponsable: ${pr.responsable}\nEstado: ${pr.estado}\nAvance: ${pr.avance}%\n\nDetalle: ${pr.detalle || 'Sin observaciones.'}`);
  }
};

window.verProyectosPilar = function(pilar) {
  const link = document.querySelector('[data-target="sec-proyectos"]');
  if (link) link.click();

  const filtro = document.getElementById('filter-pilar-proyecto');
  if (filtro) {
    filtro.value = pilar;
    filterProyectos();
  }
};

window.resolverReclamo = function(id) {
  const r = db.reclamos.find(item => item.id === id);
  if (r) {
    if (confirm(`¿Constatar y marcar la incidencia ${r.id} (${r.tipo} - ${r.barrio}) como RESUELTA?`)) {
      r.estado = 'Resuelto';
      renderReclamos();
    }
  }
};

window.verFichaPadron = function(codigo) {
  const p = db.padron.find(item => item.codigo === codigo);
  if (!p) return;

  if (db.accesoInterno.activo) {
    db.accesos.unshift({
      fecha: fechaHoraActual(),
      rol: db.accesoInterno.rol,
      motivo: db.accesoInterno.motivo,
      registros: 1,
      resultado: `Consulta ${codigo}`
    });
    renderPadron();
    alert(`FICHA INTERNA (SIMULACIÓN)\nCódigo: ${p.codigo}\nTipo: ${p.tipo}\nZona: ${p.zona}\nCategoría: ${p.categoria}\nSituación: ${p.estado}\n\nIdentidad: reservada\nDocumento: ••.•••.•••\nDomicilio exacto: reservado (solo zona)\nPartida: reservada\nMonto: reservado\n\nAcceso registrado: ${db.accesoInterno.rol} — ${db.accesoInterno.motivo}`);
  } else {
    alert(`FICHA PÚBLICA DEL PADRÓN\nCódigo seudónimo: ${p.codigo}\nTipo: ${p.tipo}\nZona: ${p.zona}\nCategoría / Rubro: ${p.categoria}\nSituación: ${p.estado}\n\nIdentidad, documento, domicilio exacto, partida y montos: RESERVADOS.\n\nPara consultar datos individuales se requiere rol habilitado y motivo. En producción, todo acceso se registra en una auditoría inmutable. Esta demo no contiene datos personales reales.\nLey 25.326 — Protección de Datos Personales y normativa provincial aplicable.`);
  }
};

window.solicitarAccesoInterno = function() {
  if (db.accesoInterno.activo) {
    alert(`Ya hay un acceso interno activo con el rol «${db.accesoInterno.rol}».`);
    return;
  }
  openModal('modal-acceso-interno');
};

window.cerrarAccesoInterno = function() {
  if (!db.accesoInterno.activo) {
    alert('No hay un acceso interno activo.');
    return;
  }
  db.accesos.unshift({
    fecha: fechaHoraActual(),
    rol: db.accesoInterno.rol,
    motivo: 'Cierre de sesión',
    registros: 0,
    resultado: 'Cerrado'
  });
  db.accesoInterno = { activo: false, rol: null, motivo: null, inicio: null };
  renderPadron();
  alert('Acceso interno cerrado. La sesión quedó registrada en la auditoría.');
};

window.emitirComprobante = function(codigo) {
  const p = db.padron.find(item => item.codigo === codigo);
  if (!p) return;

  if (!db.accesoInterno.activo) {
    alert('La emisión de comprobantes y la consulta de obligaciones requieren acceso interno habilitado.\nSolicitalo en «Padrón Unificado» indicando rol y motivo. Todo acceso queda auditado.');
    return;
  }

  db.accesos.unshift({
    fecha: fechaHoraActual(),
    rol: db.accesoInterno.rol,
    motivo: `Emisión de comprobante ${codigo}`,
    registros: 1,
    resultado: 'Consultado'
  });
  renderPadron();

  alert(`COMPROBANTE DE OBLIGACIÓN TRIBUTARIA (SIMULACIÓN)\nMunicipalidad de Jardín América\n\nTitular: ${p.codigo} — identidad reservada\nDocumento: ••.•••.•••\nZona: ${p.zona}\nSituación: ${p.estado}\nMonto: reservado — la demo no contiene importes\n\nCódigo de verificación: JA-${Math.floor(100000 + Math.random()*900000)}\n\nEmitido al titular autenticado. Acceso registrado en auditoría.`);
};

window.verFichaPatrimonial = function(id) {
  const p = db.patrimonio.find(item => item.id === id);
  if (p) {
    alert(`FICHA TÉCNICA Y REGISTRO PATRIMONIAL\nMunicipalidad de Jardín América\n\nCódigo Único: ${p.id}\nCategoría: ${p.categoria}\nDescripción: ${p.descripcion}\nDependencia Asignada: ${p.dependencia}\nFuncionario Custodio: ${p.custodio}\nEstado Operativo: ${p.estado}\nEtiquetado QR / Código de Barras: JA-PAT-${p.id}`);
  }
};

window.openModal = openModal;
window.closeModal = closeModal;