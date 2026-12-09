# Análisis y Aplicación de ControlMuni a los 4 Pilares de la Gestión Municipal

> **Documento de propuesta política.** Autoría: La Libertad Avanza Misiones – Jardín América. No es un documento oficial de la Municipalidad de Jardín América. · **Tipo:** Propuesta · marco de aplicación · **Estado:** borrador · **Versión:** 0.1 · **Fecha:** 2026-12-09

**La Libertad Avanza Misiones – Jardín América** · Propuesta para la Municipalidad de Jardín América, Provincia de Misiones, Argentina

> **Estado:** documento de visión y propuesta en desarrollo. No hay personas asignadas a los roles, canales oficiales relevados, normativa local validada ni capacidad presupuestaria confirmada. Las referencias a responsables, plazos y herramientas son propuestas a validar.

---

## 1. Propósito y alcance

Este documento analiza el sistema **ControlMuni** en su estado actual y define su aplicación concreta a los **cuatro pilares fundamentales** de la gestión municipal:

1. **Cuentas claras** — **“Cuentas claras es más que software; es reestructuración del sistema de gestión municipal”** (organigrama y roles, procesos y circuitos, optimización de recursos y aprovechamiento de nuevas tecnologías en la administración), con apoyo de herramientas digitales y datos.
2. **Salud** — gestión hospitalaria y adhesión a proyectos provinciales y nacionales.
3. **Seguridad** — adhesión a proyectos provinciales y nacionales.
4. **Educación** — acompañamiento a escuelas y colegios, adhesión a proyectos provinciales y nacionales y fortalecimiento del capital humano.

**Aclaración central (Cuentas claras):** **“Cuentas claras es más que software; es reestructuración del sistema de gestión municipal”**. Es una reforma del funcionamiento institucional: reconstruir la estructura funcional (organigrama y matriz de responsabilidades), rediseñar la gestión y los circuitos (ingresos, gastos, patrimonio, expedientes), optimizar el uso de recursos y personas, e incorporar tecnologías (digitalización, trazabilidad, analítica/IA con gobernanza) como **soporte** de esa reforma, no como sustituto de decisiones ni de normas.

El análisis distingue dos planos:

- **Plano funcional-administrativo:** qué procesos, registros, controles e indicadores requiere cada pilar.
- **Plano técnico:** qué resuelve hoy ControlMuni, qué debe adaptarse y qué debe incorporarse para sostener esos procesos con trazabilidad, seguridad y perdurabilidad.

**Criterio rector:** los cuatro pilares son el marco principal. ControlMuni y otras herramientas digitales son **apoyo transversal** para ordenar, registrar, controlar y hacer auditables los procesos; la reforma de fondo de Cuentas claras incluye también norma, roles, capacitación y gestión del cambio. La plataforma no reemplaza la política sanitaria, educativa o de seguridad: provee soporte institucional para ejecutarlas con cuentas claras.

---

## 2. Resumen ejecutivo

ControlMuni cuenta con una **concepción institucional sólida** y un **prototipo funcional** que demuestra los circuitos centrales: expedientes, rentas, patrimonio, incidencias territoriales y padrón unificado. Su documentación define principios de perdurabilidad, determinismo procedimental, soberanía de datos y protocolo de datos públicos y privados.

Sin embargo, el prototipo presenta **limitaciones técnicas estructurales** para operar como sistema municipal real:

- Es una aplicación estática sin backend, sin base de datos persistente y sin autenticación.
- Los datos viven en memoria y se pierden al recargar la página.
- No existen roles, permisos, auditoría inmutable, adjuntos documentales ni flujos de aprobación.
- El prototipo incorpora un **módulo básico de proyectos y adhesiones** y una **vista por pilares**, pero sin persistencia, adjuntos ni ciclo de aprobación completo.
- La navegación combina una **vista estratégica por pilares** con módulos administrativos transversales.

La aplicación propuesta consiste en:

1. **Consolidar la plataforma por pilares**, manteniendo los módulos administrativos como servicios transversales.
2. **Profundizar el módulo de Proyectos y Adhesiones**, con ciclo de vida completo, adjuntos y trazabilidad por pilar.
3. **Vincular cada expediente, gasto, bien e incidencia a un pilar**, para que la gestión directiva pueda medir avance, inversión y resultados por pilar.
4. **Profundizar los registros específicos** de Salud, Seguridad y Educación sin duplicar la base administrativa.
5. **Evolucionar el prototipo a una arquitectura con backend, base de datos relacional, roles y auditoría**, conforme al protocolo de datos vigente.

El resultado esperado es una plataforma única donde **cada peso ejecutado, cada expediente y cada adhesión** pueda leerse a la luz de los cuatro pilares.

---

## 3. Los 4 pilares como marco rector

| Pilar | Alcance principal | Resultado esperado | Indicador clave |
| :--- | :--- | :--- | :--- |
| **Cuentas claras** | Reestructuración del sistema de gestión municipal (administrativa, financiera, tributaria y patrimonial): organigrama y roles, procesos y circuitos, optimización de recursos y uso de nuevas tecnologías como apoyo. | Trazabilidad integral del expediente, del gasto y del patrimonio; información verificable para la ciudadanía y los organismos de control. | Porcentaje de expedientes y gastos con trazabilidad completa (según madurez del sistema). |
| **Salud** | Gestión hospitalaria municipal y adhesión a proyectos provinciales y nacionales, incluidos los provisionales. | Convenios y adhesiones ordenadas, con responsables, plazos, rendiciones y resultados verificables. | Porcentaje de adhesiones vigentes con rendición al día. |
| **Seguridad** | Adhesión a proyectos provinciales y nacionales, equipamiento y articulación territorial. | Iniciativas de seguridad formalizadas, con seguimiento de hitos, inversión y resultados. | Porcentaje de proyectos de seguridad en ejecución con hitos cumplidos. |
| **Educación** | Acompañamiento a escuelas y colegios, adhesión a proyectos provinciales y nacionales y capital humano. | Acompañamiento documentado, proyectos articulados y acciones de formación con impacto medible. | Porcentaje de establecimientos acompañados y acciones de capital humano ejecutadas. |

### 3.1. Regla de lectura institucional

Los cuatro pilares son **categorías de gestión**, no estructuras paralelas. Cada pilar utiliza los mismos servicios transversales:

- Registro único de expedientes.
- Registro único de proyectos y adhesiones.
- Circuito único del gasto.
- Inventario único de patrimonio.
- Padrón único de personas y establecimientos.
- Registro único de incidencias territoriales.
- Auditoría y trazabilidad comunes.

Esto evita la creación de sistemas duplicados y garantiza que "cuentas claras" sea una propiedad de toda la gestión, no un compartimento aislado.

---

## 4. Análisis del estado actual de ControlMuni

### 4.1. Arquitectura actual

| Componente | Estado actual | Implicancia |
| :--- | :--- | :--- |
| Interfaz | HTML estático con navegación por secciones. | Rápida de demostrar; requiere evolución para operación multiusuario. |
| Estilos | Hoja de estilos única, diseño institucional sobrio y legible. | Base visual aprovechable. |
| Lógica | JavaScript en el navegador, con un objeto `db` en memoria. | Los datos no persisten; no hay fuente única de verdad. |
| Persistencia | Ninguna. | No apto para producción sin backend y base de datos. |
| Autenticación | Ninguna. | No hay control de acceso por rol. |
| Auditoría | Ninguna. | No se cumple aún el registro inmutable previsto en la documentación. |
| Interoperabilidad | Ninguna. | No hay conectores con organismos provinciales o nacionales. |
| Despliegue | Apertura directa de `index.html` o servidor local simple. | Adecuado para prototipo y demostración. |

### 4.2. Módulos existentes

| Módulo | Qué resuelve hoy | Datos que registra | Brecha principal |
| :--- | :--- | :--- | :--- |
| **Pilares Estratégicos** | Presenta los cuatro pilares, su avance, cobertura y proyectos. | Pilar, expedientes, proyectos, avance, indicador. | Vista demostrativa; requiere metas y series históricas. |
| **Gobierno y Roles** | Presenta el organigrama funcional, el catálogo de roles del Ejecutivo y del Legislativo, la matriz RACI, las tres cadenas y los cuatro controles. | Rol, ámbito, misión, decisión, control, herramienta, indicador, RACI y fases. | Vista demostrativa; no aplica permisos ni RBAC real. |
| **Marco Institucional** | Presenta visión, misión y principios rectores. | Contenido estático. | Los pilares se desarrollan en la vista estratégica y en este documento. |
| **Control de Gestión** | Muestra indicadores generales y carga procesal por dependencia. | Datos de ejemplo. | No mide todavía tiempos, costos ni resultados por pilar. |
| **Registro de Expedientes** | Caratula, busca, filtra por pilar y consulta expedientes. | Número, fecha, titular seudónimo, tipo, pilar, dependencia, estado. | No vincula aún el expediente a un proyecto, gasto o adhesión. |
| **Proyectos y Adhesiones** | Registra y filtra proyectos por pilar, jurisdicción y estado. | Código, pilar, nombre, jurisdicción, organismo, responsable, avance, estado. | Sin adjuntos, rendiciones, hitos ni persistencia. |
| **Ordenamiento Tributario** | Consulta del titular autenticado y simulación de moratoria. | Código seudónimo, situación y plan. | Sin montos individuales; requiere autenticación y auditoría. |
| **Patrimonio e Inventario** | Registra bienes, vehículos y fichas técnicas. | Código, categoría, descripción, dependencia, custodio, estado. | No vincula bienes a proyectos o pilares. |
| **Incidencias Territoriales** | Registra y resuelve reclamos por barrio y categoría. | Número, fecha, barrio, categoría, detalle, estado, urgencia. | No mide tiempos, costos ni relación con proyectos. |
| **Padrón Unificado** | Consulta agregada y registros seudonimizados; acceso interno simulado con auditoría. | Código, tipo, zona, categoría y situación. | Sin identidades ni montos; requiere backend y RBAC real. |

### 4.3. Modelo de datos actual

Entidades implementadas en el prototipo:

- `pilares`: eje estratégico, descripción, cobertura, indicador y color institucional.
- `proyectos`: código, pilar, nombre, jurisdicción, organismo, responsable, avance, estado y detalle.
- `tramites`: expediente, fecha, titular seudónimo (o dependencia), tipo, pilar, área, estado y prioridad. Sin DNI.
- `reclamos`: incidencia, fecha, barrio, tipo, detalle, estado y urgencia.
- `padron`: código seudónimo, tipo, zona, categoría y situación. Sin nombres, DNI, domicilio exacto, partida ni montos.
- `patrimonio`: código, categoría, descripción, dependencia, custodio y estado.
- `gobierno`: roles, cadenas, controles, matriz RACI y fases de implementación.

Entidades ausentes y necesarias para los cuatro pilares:

- **Establecimiento**: escuela, colegio, centro de salud, dependencia de seguridad u otro actor territorial.
- **Convenio**: instrumento legal que formaliza una adhesión o articulación.
- **Documento**: adjunto, versión, firma, fecha y estado de validación.
- **Gasto por proyecto**: imputación presupuestaria y circuito de las cuatro etapas.
- **Hito y rendición**: seguimiento de avances, comprobantes y resultados.
- **Indicador**: meta, avance, período y fuente.
- **Usuario/Rol**: responsabilidad, permisos y trazabilidad de acciones.
- **Auditoría**: evento, usuario, fecha, acción, valor anterior y nuevo.

### 4.4. Fortalezas

1. **Enfoque institucional claro:** el expediente como unidad de registro y la trazabilidad como principio.
2. **Circuito financiero definido:** Reserva → Compromiso → Devengado → Orden de Pago.
3. **Patrimonio con identificación única:** código patrimonial y ficha técnica.
4. **Padrón unificado:** base para vincular personas, inmuebles y establecimientos.
5. **Gestión territorial:** clasificación de incidencias por barrio y categoría.
6. **Protocolo de datos:** clasificación entre públicos, privados y restringidos.
7. **Documentación estratégica:** principios, hitos, guías y criterios editoriales.
8. **Interfaz sobria y consistente:** adecuada para una institución pública.

### 4.5. Limitaciones y brechas técnicas

| Brecha | Impacto en los pilares | Prioridad |
| :--- | :--- | :--- |
| Sin backend ni base de datos | No hay registro real ni continuidad entre sesiones. | Crítica |
| Sin autenticación ni roles | No se puede proteger información de salud, educación o seguridad. | Crítica |
| Sin auditoría inmutable | No se cumple la trazabilidad exigida por el marco institucional. | Crítica |
| Proyectos y adhesiones sin persistencia ni adjuntos | No hay ciclo completo de rendición y control documental. | Alta |
| Vínculo expediente–pilar implementado; falta proyecto–gasto–bien | No se puede medir inversión ejecutada por proyecto y pilar. | Alta |
| Sin adjuntos documentales | Convenios, actas y rendiciones quedan fuera del sistema. | Alta |
| Sin flujos de aprobación | Los estados no reflejan responsables ni firmas. | Alta |
| Sin reportes ni exportación | No hay rendición de cuentas ni tableros formales. | Alta |
| Sin interoperabilidad | No hay cruce con organismos provinciales o nacionales. | Media |
| Datos de ejemplo fijos | El prototipo no demuestra volumen ni casos reales. | Media |
| Sin metas ni series históricas por pilar | El avance se calcula sobre datos de ejemplo, sin línea de base. | Media |

### 4.6. Análisis de la documentación

La documentación existente es valiosa y consistente en su tono. El estado actual de ordenamiento es el siguiente:

1. **Terminología unificada:** la palabra **"pilares"** se reserva para los cuatro ejes estratégicos y los postulados institucionales se denominan **"principios rectores"**.
2. **Enlaces internos corregidos:** la documentación utiliza rutas relativas del repositorio.
3. **Pilares incorporados:** Salud, Seguridad y Educación se desarrollan en este documento y en la [matriz ejecutiva](coalicion_pilares_jardin_america.md).
4. **Desarrollo de Cuentas claras:** el catálogo de roles, la matriz RACI, las tres cadenas, los cuatro controles y el plan por fases se desarrollan en [Cuentas claras: modernización y roles](cuentas_claras_modernizacion_y_roles.md).

---

## 5. Principio de aplicación: ControlMuni como columna vertebral

### 5.1. Dos capas complementarias

```
┌──────────────────────────────────────────────────────────────────┐
│                    4 PILARES ESTRATÉGICOS                        │
│   Cuentas claras │ Salud │ Seguridad │ Educación                 │
└───────────────────────────────┬──────────────────────────────────┘
                                │
┌───────────────────────────────▼──────────────────────────────────┐
│              CONTROL MUNI — SERVICIOS TRANSVERSALES              │
│  Expedientes │ Proyectos/Adhesiones │ Finanzas │ Patrimonio       │
│  Padrón │ Incidencias │ Documentos │ Auditoría │ Indicadores     │
└───────────────────────────────┬──────────────────────────────────┘
                                │
┌───────────────────────────────▼──────────────────────────────────┐
│                 REGISTROS ESPECÍFICOS POR PILAR                  │
│  Salud: efectores, convenios, prestaciones, insumos              │
│  Seguridad: iniciativas, equipamiento, articulación              │
│  Educación: establecimientos, acompañamiento, capital humano     │
│  Cuentas claras: rentas, gasto, patrimonio, transparencia        │
└──────────────────────────────────────────────────────────────────┘
```

### 5.2. Servicios transversales mínimos

| Servicio | Función | Pilares que lo usan |
| :--- | :--- | :--- |
| **Expedientes** | Registrar, derivar, dictaminar y archivar actuaciones. | Todos |
| **Proyectos y Adhesiones** | Gestionar el ciclo de vida de programas y convenios. | Todos, con mayor intensidad en Salud, Seguridad y Educación |
| **Finanzas** | Imputar reservas, compromisos, devengados y órdenes de pago. | Todos |
| **Patrimonio** | Inventariar bienes, equipamiento y vehículos afectados. | Todos |
| **Padrón** | Identificar personas, inmuebles, comercios y establecimientos. | Todos |
| **Incidencias** | Recibir y resolver demandas territoriales. | Todos |
| **Documentos** | Adjuntar, versionar y validar instrumentos legales. | Todos |
| **Auditoría** | Registrar accesos y cambios de forma inmutable. | Todos |
| **Indicadores** | Medir avance, cobertura, tiempos y resultados. | Todos |

### 5.3. Regla de imputación obligatoria

Todo registro relevante debe contener, como mínimo:

- **Pilar** al que pertenece.
- **Proyecto o adhesión** al que se vincula, cuando corresponda.
- **Dependencia responsable**.
- **Estado** dentro de un flujo definido.
- **Responsable** de la acción.
- **Documento de respaldo**, cuando exista.
- **Fecha y usuario** de creación y última modificación.

Esta regla es la que permite que "cuentas claras" se aplique a los cuatro pilares y no solo al área de Hacienda.

---

## 6. Aplicación por pilar

### 6.1. Pilar 1 — Cuentas claras

#### Objetivo

Reestructurar digitalmente la gestión para que el expediente, el gasto, el patrimonio y la renta sean trazables, verificables y auditables.

#### Cobertura actual de ControlMuni

- Registro de expedientes.
- Consulta tributaria y comprobante oficial simulado.
- Inventario patrimonial y ficha técnica.
- Indicadores generales de gestión.
- Documentación de circuito del gasto y transparencia.

#### Brechas

- El expediente no se vincula al gasto ni al patrimonio.
- No hay circuito real de las cuatro etapas del gasto.
- No hay conciliación bancaria, caja ni rendición al Tribunal de Cuentas.
- No hay portal público de transparencia.
- No hay auditoría inmutable.

#### Diseño aplicado

**Procesos:**

1. Caratulación única del expediente con pilar y proyecto.
2. Derivación con confirmación de recepción en cada dependencia.
3. Dictamen y resolución con firma responsable.
4. Imputación presupuestaria en cuatro etapas.
5. Registro patrimonial del bien adquirido o afectado.
6. Publicación de indicadores y documentos públicos.
7. Archivo histórico con trazabilidad completa.

**Registros:**

- Expediente con pilar, tipo, responsable, estado y documentos.
- Gasto con partida, proyecto, etapa, importe y comprobante.
- Bien con código único, custodio, dependencia y proyecto asociado.
- Indicador con fórmula, período, meta y fuente.

**Tablero sugerido:**

| Indicador | Fórmula | Meta |
| :--- | :--- | :--- |
| Expedientes con trazabilidad completa | Expedientes con todos los pases registrados / total | ≥ 95% |
| Gasto con circuito completo | Gastos con Reserva, Compromiso, Devengado y Orden de Pago / total | 100% |
| Bienes inventariados | Bienes con código y custodio / total estimado | ≥ 98% |
| Publicación de información pública | Documentos publicados en plazo / documentos obligatorios | 100% |

**Acciones inmediatas sobre el prototipo:**

- Agregar el campo **Pilar** a los expedientes.
- Incorporar el módulo de **Proyectos y Adhesiones**.
- Vincular patrimonio y gasto a proyecto.
- Crear el tablero por pilar.

#### Resultado esperado

Cada expediente, gasto y bien puede responderse con cuatro preguntas: **¿a qué pilar pertenece?, ¿qué proyecto lo origina?, ¿quién es responsable?, ¿dónde está el respaldo documental?**

---

### 6.2. Pilar 2 — Salud

#### Objetivo

Ordenar la gestión municipal del vínculo con el sistema hospitalario y las adhesiones a proyectos provinciales, nacionales y provisionales, con trazabilidad administrativa, financiera y documental.

#### Cobertura actual de ControlMuni

- Expedientes para notas, convenios y adhesiones.
- Circuito del gasto para partidas y rendiciones.
- Padrón para programas territoriales.
- Protocolo de datos para información sensible.
- Incidencias territoriales para demandas de servicios.

#### Brechas

- No existe un registro específico de efectores, programas o prestaciones.
- No hay ciclo de vida de adhesiones.
- No hay seguimiento de rendiciones ni de contraprestaciones.
- No hay tablero de salud.
- No hay integración con registros provinciales o nacionales.

#### Diseño aplicado

**Procesos:**

1. Identificación del programa o proyecto de salud.
2. Evaluación de requisitos y factibilidad municipal.
3. Formalización de la adhesión o convenio.
4. Designación de responsable y equipo.
5. Ejecución con hitos, prestaciones y recursos.
6. Rendición administrativa y financiera.
7. Evaluación de resultados y cierre.

**Registros específicos:**

- **Programa/Adhesión:** nombre, jurisdicción, organismo, estado, vigencia, responsable, contraparte.
- **Efector o centro de salud:** nombre, dependencia, ubicación, servicios, población estimada.
- **Prestación o acción:** tipo, período, cantidad, población alcanzada, insumos.
- **Rendición:** período, monto, comprobantes, estado, observaciones.
- **Indicador sanitario agregado:** cobertura, accesibilidad, tiempos, satisfacción.

**Tablero sugerido:**

| Indicador | Fórmula | Meta |
| :--- | :--- | :--- |
| Adhesiones vigentes | Adhesiones aprobadas y vigentes / total identificadas | ≥ 80% |
| Rendiciones al día | Rendiciones presentadas en plazo / total exigibles | 100% |
| Cobertura de programas | Población alcanzada / población objetivo | Según programa |
| Expedientes de salud resueltos en plazo | Resueltos en plazo / total | ≥ 90% |

**Reglas de datos:**

- La información nominal de salud se clasifica como **privada o sensible**.
- Los tableros públicos muestran solo datos agregados y anonimizados.
- El acceso se restringe por rol y queda auditado.

**Acciones inmediatas:**

- Crear la serie de expedientes **"Salud — Convenios y Adhesiones"**.
- Registrar cada programa con responsable, estado y fecha de rendición.
- Incorporar un tablero de adhesiones y rendiciones.

#### Resultado esperado

La gestión de salud municipal cuenta con un **registro único de programas y adhesiones**, con responsables, plazos, rendiciones y resultados verificables.

---

### 6.3. Pilar 3 — Seguridad

#### Objetivo

Ordenar la gestión municipal de las iniciativas de seguridad y las adhesiones a proyectos provinciales y nacionales, con seguimiento de hitos, inversión, equipamiento y articulación territorial.

#### Cobertura actual de ControlMuni

- Expedientes para convenios, actas y oficios.
- Circuito del gasto para equipamiento y mantenimiento.
- Patrimonio para bienes y vehículos afectados.
- Incidencias territoriales para demandas ciudadanas.
- Protocolo de datos para información reservada.

#### Brechas

- No existe un registro específico de iniciativas y programas de seguridad.
- No hay seguimiento de hitos, contraprestaciones o resultados.
- No hay vínculo entre equipamiento y proyecto.
- No hay tablero de seguridad.
- No hay integración con organismos provinciales o nacionales.

#### Diseño aplicado

**Procesos:**

1. Identificación de la iniciativa o programa.
2. Evaluación de competencia municipal y requisitos.
3. Formalización de la adhesión o convenio.
4. Asignación de responsable y recursos.
5. Ejecución con hitos y equipamiento afectado.
6. Rendición y control.
7. Evaluación y cierre.

**Registros específicos:**

- **Iniciativa/Adhesión:** nombre, jurisdicción, organismo, estado, vigencia, responsable.
- **Hito:** descripción, fecha prevista, fecha real, estado, evidencia.
- **Equipamiento afectado:** bien patrimonial, cantidad, dependencia, custodio.
- **Contraprestación:** obligación municipal, obligación externa, estado.
- **Indicador agregado:** cobertura, tiempos de respuesta, inversión ejecutada.

**Tablero sugerido:**

| Indicador | Fórmula | Meta |
| :--- | :--- | :--- |
| Proyectos de seguridad en ejecución | Proyectos activos / total aprobados | ≥ 70% |
| Hitos cumplidos en plazo | Hitos cumplidos en fecha / total | ≥ 85% |
| Inversión ejecutada | Monto devengado / monto comprometido | ≥ 90% |
| Equipamiento inventariado y asignado | Bienes con custodio y proyecto / total | 100% |

**Reglas de datos:**

- La información operativa sensible se clasifica como **restringida**.
- La publicación se limita a indicadores agregados y estado de proyectos.
- El acceso se restringe por rol y queda auditado.

**Acciones inmediatas:**

- Crear la serie **"Seguridad — Programas y Adhesiones"**.
- Registrar hitos y equipamiento afectado.
- Incorporar un tablero de avance e inversión.

#### Resultado esperado

Cada iniciativa de seguridad cuenta con **estado, responsable, hitos, inversión y evidencia**, y el equipamiento municipal queda vinculado al proyecto que lo origina.

---

### 6.4. Pilar 4 — Educación

#### Objetivo

Acompañar a escuelas y colegios con gestión ordenada, documentar las adhesiones a proyectos provinciales y nacionales y fortalecer el **capital humano** mediante acciones de formación, articulación y seguimiento.

#### Cobertura actual de ControlMuni

- Expedientes para solicitudes, convenios y actas.
- Padrón para registrar establecimientos y actores.
- Incidencias territoriales para demandas de mantenimiento y servicios.
- Circuito del gasto para apoyos y cofinanciamiento.
- Protocolo de datos para información de menores y personal.

#### Brechas

- No existe un registro específico de establecimientos educativos.
- No hay ciclo de vida de acompañamiento.
- No hay registro de acciones de capital humano.
- No hay tablero educativo.
- No hay integración con autoridades provinciales o nacionales.

#### Diseño aplicado

**Procesos:**

1. Relevamiento de establecimientos y necesidades.
2. Priorización del acompañamiento.
3. Formalización de la articulación o adhesión.
4. Ejecución de acciones y proyectos.
5. Registro de capacitaciones y acciones de capital humano.
6. Evaluación de resultados.
7. Rendición y cierre.

**Registros específicos:**

- **Establecimiento educativo:** nombre, nivel, gestión, domicilio, contacto institucional, matrícula estimada.
- **Acompañamiento:** tipo, período, responsable, estado, acciones.
- **Adhesión/Proyecto:** nombre, jurisdicción, organismo, estado, vigencia.
- **Acción de capital humano:** tipo, participantes, institución, horas, resultado.
- **Indicador agregado:** establecimientos acompañados, acciones ejecutadas, participantes.

**Tablero sugerido:**

| Indicador | Fórmula | Meta |
| :--- | :--- | :--- |
| Establecimientos acompañados | Establecimientos con acompañamiento activo / total | ≥ 80% |
| Adhesiones educativas vigentes | Adhesiones aprobadas y vigentes / total identificadas | ≥ 80% |
| Acciones de capital humano ejecutadas | Acciones realizadas / planificadas | ≥ 90% |
| Participantes en formación | Participantes únicos / objetivo | Según plan |

**Reglas de datos:**

- La información de menores y personal se clasifica como **privada o sensible**.
- La publicación se limita a datos agregados por establecimiento o programa.
- El acceso se restringe por rol y queda auditado.

**Acciones inmediatas:**

- Incorporar el subregistro de **establecimientos educativos** en el padrón.
- Crear la serie **"Educación — Acompañamiento y Proyectos"**.
- Registrar las acciones de capital humano como proyectos con indicadores.

#### Resultado esperado

El acompañamiento educativo cuenta con **establecimientos identificados, acciones documentadas, adhesiones ordenadas y resultados medibles** en capital humano.

---

## 7. Módulo transversal: Proyectos y Adhesiones

Este módulo es la pieza que permite aplicar ControlMuni a los cuatro pilares, especialmente a Salud, Seguridad y Educación.

### 7.1. Ciclo de vida

```
[1. Identificación]
        ↓
[2. Evaluación]
        ↓
[3. Adhesión / Convenio]
        ↓
[4. Implementación]
        ↓
[5. Rendición]
        ↓
[6. Evaluación]
        ↓
[7. Cierre / Archivo]
```

### 7.2. Estados mínimos

- **Identificado:** detectado, sin evaluación.
- **En evaluación:** se analizan requisitos y factibilidad.
- **Adhesión presentada:** documentación ingresada.
- **Aprobado:** adhesión o convenio vigente.
- **En ejecución:** acciones en curso.
- **En rendición:** se presentan comprobantes y resultados.
- **Observado:** requiere corrección.
- **Cerrado:** finalizado y archivado.

### 7.3. Campos mínimos

| Campo | Tipo | Obligatorio |
| :--- | :--- | :--- |
| Código único | Texto | Sí |
| Pilar | Selección | Sí |
| Nombre del proyecto/adhesión | Texto | Sí |
| Jurisdicción | Provincial / Nacional / Provisional / Municipal | Sí |
| Organismo | Texto | Sí |
| Responsable municipal | Texto | Sí |
| Estado | Selección | Sí |
| Fecha de inicio | Fecha | Sí |
| Fecha de cierre prevista | Fecha | No |
| Avance | Porcentaje | Sí |
| Monto comprometido | Moneda | No |
| Monto ejecutado | Moneda | No |
| Documento de respaldo | Adjunto | No |
| Observaciones | Texto | No |

### 7.4. Reglas de control

1. Un proyecto no puede pasar a **En ejecución** sin responsable y documento de adhesión.
2. Un proyecto no puede pasar a **Cerrado** sin rendición y evaluación.
3. Todo cambio de estado registra usuario, fecha y fundamento.
4. Todo proyecto debe estar vinculado a un pilar.
5. Los proyectos de Salud, Seguridad y Educación requieren clasificación de datos según el protocolo vigente.

---

## 8. Modelo de datos objetivo

### 8.1. Entidades principales

| Entidad | Descripción | Relaciones |
| :--- | :--- | :--- |
| **Pilar** | Eje estratégico de gestión. | 1:N Proyecto, Expediente, Indicador |
| **Proyecto/Adhesión** | Programa, convenio o iniciativa. | N:1 Pilar; 1:N Expediente, Gasto, Hito, Documento |
| **Expediente** | Actuación administrativa. | N:1 Pilar, Proyecto; 1:N Documento, Pase |
| **Persona titular de obligaciones** | Persona física o jurídica con obligaciones tributarias municipales. | 1:N Obligación, Inmueble, Establecimiento |
| **Establecimiento** | Escuela, centro de salud, comercio u organismo. | N:1 Padrón; 1:N Acompañamiento, Incidencia |
| **Gasto** | Imputación presupuestaria. | N:1 Proyecto, Partida; 1:N Documento |
| **Bien** | Bien mueble o inmueble. | N:1 Dependencia; N:1 Proyecto |
| **Incidencia** | Demanda territorial. | N:1 Barrio; N:1 Proyecto |
| **Documento** | Respaldo digital. | N:1 Expediente, Proyecto, Gasto |
| **Indicador** | Medición de avance o resultado. | N:1 Pilar, Proyecto |
| **Usuario/Rol** | Responsable y permisos. | 1:N Acción, Auditoría |
| **Auditoría** | Registro inmutable de eventos. | N:1 Usuario |

### 8.2. Reglas de integridad

- Ningún expediente sin pilar.
- Ningún gasto sin partida y proyecto, cuando corresponda.
- Ningún bien sin custodio y dependencia.
- Ninguna incidencia sin barrio y categoría.
- Ningún proyecto sin responsable y estado.
- Ningún cierre sin rendición.
- Ninguna modificación sin registro de auditoría.

---

## 9. Arquitectura funcional objetivo

### 9.1. Capas

| Capa | Componentes | Función |
| :--- | :--- | :--- |
| **Presentación** | Portal interno, portal público, tableros. | Operación y transparencia. |
| **Procesos** | Expedientes, proyectos, finanzas, patrimonio, incidencias. | Ejecución de circuitos administrativos. |
| **Datos** | Base relacional, documentos, auditoría. | Fuente única de verdad. |
| **Integración** | Conectores con organismos provinciales y nacionales. | Interoperabilidad. |
| **Gobernanza** | Roles, permisos, protocolos, indicadores. | Control y cumplimiento. |

### 9.2. Roles mínimos

- **Autoridad directiva:** lectura integral y aprobación de hitos.
- **Responsable de pilar:** gestión de proyectos y adhesiones del pilar.
- **Responsable de área:** ejecución de expedientes y tareas.
- **Administrador de datos:** padrón, usuarios y configuraciones.
- **Auditor:** lectura de registros y auditoría.
- **Ciudadanía:** consulta pública y trámites habilitados.

### 9.3. Seguridad y datos

- Autenticación obligatoria.
- Control de acceso basado en roles (RBAC).
- Registro de auditoría inmutable.
- Clasificación de datos públicos, privados y restringidos.
- Anonimización en reportes públicos.
- Respaldo y exportación en formatos abiertos.

---

## 10. Hoja de ruta de aplicación

La implementación se organiza en hitos de maduración, no en plazos rígidos.

### Hito 0 — Orden y nomenclatura

- Unificar la terminología: **4 pilares** y **principios rectores**.
- Corregir enlaces documentales.
- Definir responsables por pilar.
- Aprobar la matriz de indicadores.

### Hito 1 — Cuentas claras como base

- Incorporar el campo Pilar en expedientes.
- Implementar el módulo de Proyectos y Adhesiones.
- Vincular gasto y patrimonio a proyectos.
- Crear el tablero por pilar.
- Definir el circuito de auditoría.

### Hito 2 — Educación y capital humano

- Registrar establecimientos educativos.
- Crear la serie de acompañamiento.
- Registrar acciones de capital humano.
- Publicar indicadores agregados.

### Hito 3 — Salud

- Registrar programas y adhesiones.
- Implementar el ciclo de rendición.
- Clasificar datos sensibles.
- Publicar indicadores agregados.

### Hito 4 — Seguridad

- Registrar iniciativas y adhesiones.
- Vincular equipamiento y hitos.
- Implementar el tablero de avance e inversión.
- Clasificar información restringida.

### Hito 5 — Consolidación

- Interoperabilidad con organismos provinciales y nacionales.
- Portal público de transparencia.
- Auditoría inmutable y respaldos.
- Evaluación anual por pilar.

---

## 11. Indicadores por pilar

| Pilar | Indicador | Fórmula | Fuente |
| :--- | :--- | :--- | :--- |
| Cuentas claras | Trazabilidad de expedientes | Expedientes con pases completos / total | Registro de expedientes |
| Cuentas claras | Ejecución del gasto | Gastos con circuito completo / total | Módulo financiero |
| Salud | Adhesiones vigentes | Adhesiones vigentes / identificadas | Proyectos y adhesiones |
| Salud | Rendiciones al día | Rendiciones en plazo / exigibles | Proyectos y adhesiones |
| Seguridad | Hitos cumplidos | Hitos en fecha / total | Proyectos y adhesiones |
| Seguridad | Inversión ejecutada | Devengado / comprometido | Módulo financiero |
| Educación | Establecimientos acompañados | Con acompañamiento / total | Padrón y acompañamiento |
| Educación | Capital humano | Acciones ejecutadas / planificadas | Proyectos y adhesiones |

---

## 12. Riesgos y controles

| Riesgo | Impacto | Control |
| :--- | :--- | :--- |
| Duplicación de registros por pilar | Información inconsistente | Servicios transversales únicos y regla de imputación. |
| Datos sensibles expuestos | Daño a personas y responsabilidad legal | RBAC, clasificación y anonimización. |
| Adhesiones sin rendición | Pérdida de recursos y observaciones | Estado "Cerrado" bloqueado sin rendición. |
| Proyectos sin responsable | Falta de trazabilidad | Campo obligatorio y alertas. |
| Carga administrativa excesiva | Baja adopción | Formularios mínimos y automatización progresiva. |
| Dependencia de proveedores | Pérdida de soberanía | Formatos abiertos, documentación y exportación. |
| Uso político de recursos | Incumplimiento del principio de neutralidad | Auditoría, publicación y prohibición expresa. |

---

## 13. Conclusiones y recomendaciones

1. **Los cuatro pilares deben ser el marco principal de lectura del sistema.** ControlMuni es el soporte transversal que los hace operables.
2. **El módulo de Proyectos y Adhesiones es la pieza faltante más importante** para Salud, Seguridad y Educación.
3. **La vinculación expediente–pilar–proyecto–gasto–bien** es la condición para que "cuentas claras" se aplique a toda la gestión.
4. **El prototipo actual es una base válida para demostración y diseño**, pero requiere backend, base de datos, roles y auditoría para operar.
5. **La implementación debe comenzar por Cuentas claras** como base común y avanzar en paralelo con Educación, Salud y Seguridad según capacidad institucional.
6. **La transparencia debe ser diferencial:** datos públicos agregados, datos privados protegidos y datos restringidos con acceso controlado.
7. **La medición por pilar es obligatoria:** sin indicadores, los pilares quedan como enunciados y no como gestión verificable.

---

## Anexo A — Matriz de trazabilidad pilar → módulo → documento

| Pilar | Módulos de ControlMuni | Documentos de referencia |
| :--- | :--- | :--- |
| Cuentas claras | Control de Gestión, Expedientes, Tributario, Finanzas, Patrimonio, Padrón | `resumen_ejecutivo_y_lista_gerencial.md`, `reforma_patrimonial_y_economica.md`, `protocolo_datos_publicos_y_privados.md` |
| Salud | Expedientes, Proyectos y Adhesiones, Finanzas, Padrón, Incidencias | `estrategia_de_implementacion_y_mejoras.md`, `protocolo_datos_publicos_y_privados.md` |
| Seguridad | Expedientes, Proyectos y Adhesiones, Finanzas, Patrimonio, Incidencias | `estrategia_de_implementacion_y_mejoras.md`, `protocolo_datos_publicos_y_privados.md`, `licitacion_obras_locales.md` |
| Educación | Expedientes, Proyectos y Adhesiones, Padrón, Incidencias, Finanzas | `guia_diagnostico_municipal.md`, `estrategia_de_implementacion_y_mejoras.md`, `protocolo_datos_publicos_y_privados.md` |

## Anexo B — Backlog de cambios sobre el prototipo

| Cambio | Tipo | Prioridad |
| :--- | :--- | :--- |
| Agregar campo Pilar a expedientes | Funcional | Alta |
| Crear sección y módulo de Proyectos y Adhesiones | Funcional | Alta |
| Crear tablero por pilar | Funcional | Alta |
| Vincular patrimonio a proyecto | Funcional | Media |
| Vincular gasto a proyecto | Funcional | Media |
| Agregar filtros por pilar y estado | Usabilidad | Media |
| Incorporar subregistro de establecimientos educativos | Funcional | Media |
| Incorporar registro de efectores de salud | Funcional | Media |
| Incorporar registro de iniciativas de seguridad | Funcional | Media |
| Persistencia en base de datos | Técnico | Crítica |
| Autenticación y roles | Técnico | Crítica |
| Auditoría inmutable | Técnico | Crítica |
| Adjuntos documentales | Técnico | Alta |
| Exportación de reportes | Técnico | Alta |
| Interoperabilidad provincial/nacional | Técnico | Media |
