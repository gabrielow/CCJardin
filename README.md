# ControlMuni - Sistema de Ordenamiento y Gestión Municipal
### Municipalidad de Jardín América, Provincia de Misiones, Argentina

**ControlMuni** es la plataforma institucional diseñada para estructurar el ordenamiento administrativo, la trazabilidad tributaria y la preservación del legado público de la Municipalidad de Jardín América.

**Demo publicada:** [https://gabrielow.github.io/CCJardin/](https://gabrielow.github.io/CCJardin/)

> Prototipo funcional estático: muestra el modelo de gestión y la vista **Gobierno y Roles**. No aplica permisos reales, RBAC ni auditoría inmutable.
>
> **Privacidad:** la demo no contiene datos personales reales. El **Padrón Unificado** se muestra con códigos seudónimos y datos agregados; nunca publica nombres, DNI/CUIT, domicilios, partidas ni deudas individuales. Ver [protocolo de datos públicos y privados](docs/protocolo_datos_publicos_y_privados.md).
>
> **Estado del proyecto:** visión y propuesta en desarrollo. **No hay personas asignadas a los roles, canales oficiales relevados, normativa local validada ni capacidad operativa confirmada.** Las referencias a responsables, plazos y herramientas son propuestas a validar; no constituyen un plan aprobado ni un anuncio de implementación.

---

## 🎯 Los 4 Pilares de la Gestión

El sistema se aplica a los cuatro pilares fundamentales definidos para la gestión municipal:

| Pilar | Alcance | Respuesta de ControlMuni |
| :--- | :--- | :--- |
| **1. Cuentas claras** | **“Cuentas claras es más que software; es reestructuración del sistema de gestión municipal”**: organigrama, procesos, roles, optimización de recursos y nuevas tecnologías como apoyo. | Trazabilidad de expedientes, gasto, patrimonio y rentas; base para rendición de los demás pilares. |
| **2. Salud** | Gestión hospitalaria y adhesión a proyectos provinciales y nacionales. | Registro de programas, adhesiones, rendiciones e indicadores. |
| **3. Seguridad** | Adhesión a proyectos provinciales y nacionales. | Registro de iniciativas, hitos, equipamiento e inversión. |
| **4. Educación** | Acompañamiento a escuelas y colegios, adhesión a proyectos y capital humano. | Registro de establecimientos, acompañamiento y formación. |

* **Análisis y aplicación a los 4 pilares:** Ver [docs/analisis_aplicacion_controlmuni_4_pilares.md](docs/analisis_aplicacion_controlmuni_4_pilares.md)
* **Matriz ejecutiva de aplicación:** Ver [docs/coalicion_pilares_jardin_america.md](docs/coalicion_pilares_jardin_america.md)
* **Cuentas claras — modernización y roles:** Ver [docs/cuentas_claras_modernizacion_y_roles.md](docs/cuentas_claras_modernizacion_y_roles.md)

### Regla de aplicación

Los cuatro pilares son el marco principal. ControlMuni provee los **servicios transversales** que los ordenan y hacen auditables: expedientes, proyectos y adhesiones, finanzas, patrimonio, padrón, incidencias, documentos, auditoría e indicadores.

**“Cuentas claras es más que software; es reestructuración del sistema de gestión municipal”:** abarca organigrama, procesos, roles, optimización de recursos y nuevas tecnologías como apoyo. La herramienta digital acompaña esa reforma; no la sustituye.

Todo registro relevante se imputa a un **pilar**, a un **proyecto o adhesión** cuando corresponda, a una **dependencia responsable** y a un **estado** dentro de un flujo definido.

---

## 🏛️ Principios Rectores de la Institucionalidad

Como ente público de **existencia continuada e indefinida**, la plataforma se fundamenta en cuatro principios rectores:

1. **Orden Institucional:** Reglas administrativas previsibles y estructuradas.
2. **Procesos Claros y Concretos:** Definición explícita de secuencias procedimentales para cada trámite.
3. **Eficiencia Sólida:** Soluciones reales a las demandas ciudadanas inmediatas y futuras.
4. **Preservación del Legado:** Custodia inmutable de los expedientes y registros históricos del municipio.

A ellos se suman la **soberanía de datos**, la **gobernanza de datos públicos y privados** y la **neutralidad de los recursos públicos**.

* **Resumen Ejecutivo y Lista Gerencial:** Ver [docs/resumen_ejecutivo_y_lista_gerencial.md](docs/resumen_ejecutivo_y_lista_gerencial.md)
* **Informe gerencial auditado: Cuentas claras y campaña de comunicación:** Ver [docs/informe_gerencial_cuentas_claras_y_campana_comunicacion_auditado.md](docs/informe_gerencial_cuentas_claras_y_campana_comunicacion_auditado.md) — filosofía, ejes de campaña para la ciudadanía, auditoría por perfiles y plan actualizado.
* **Guía de Redacción y Criterios Editoriales:** Ver [docs/guia_de_redaccion_del_proyecto.md](docs/guia_de_redaccion_del_proyecto.md)
* **Marco Estratégico:** Ver [docs/marco_estrategico.md](docs/marco_estrategico.md)
* **Documento Maestro de Implementación y Mejoras:** Ver [docs/estrategia_de_implementacion_y_mejoras.md](docs/estrategia_de_implementacion_y_mejoras.md)
* **Reforma de Gestión Patrimonial y Económica:** Ver [docs/reforma_patrimonial_y_economica.md](docs/reforma_patrimonial_y_economica.md)
* **Protocolo de Datos Públicos y Privados:** Ver [docs/protocolo_datos_publicos_y_privados.md](docs/protocolo_datos_publicos_y_privados.md)
* **Checklist operativo de publicación y comunicación:** Ver [docs/checklist_publicacion_comunicacion.md](docs/checklist_publicacion_comunicacion.md)
* **Viabilidad de Licitación de Obras a Pymes Locales:** Ver [docs/licitacion_obras_locales.md](docs/licitacion_obras_locales.md)
* **Guía de Relevamiento Diagnóstico Municipal:** Ver [docs/guia_diagnostico_municipal.md](docs/guia_diagnostico_municipal.md)

---

## Glosario breve (términos canónicos)

- **Lenguaje neutro (obligatorio):** redacción en español neutro, sin duplicaciones innecesarias ni formas como “vecina/vecino” o “ciudadanas/ciudadanos”; se evita “contribuyente(s)”.
- **Persona obligada al pago de tributos municipales / persona con obligaciones tributarias municipales:** persona física o jurídica con obligaciones tributarias ante el municipio (uso general).
- **Responsable tributario municipal:** equivalente técnico-jurídico, cuando corresponda tono formal.
- **Titular / personas titulares (de obligaciones tributarias municipales):** responsables identificados en el padrón o en la cuenta; coherente con “titular autenticado” en la interfaz.
- **Padrón Unificado:** registro institucional que integra información catastral, comercial y de obligaciones municipales, con privacidad por diseño.
- **Datos públicos:** información institucional divulgable con fines de transparencia, publicada con cautelas y, si aplica, en formatos abiertos.
- **Datos privados/sensibles:** información personal o sensible (incluida la situación tributaria individual) protegida; no se publica.
- **Datos restringidos:** uso interno o reservado (borradores, auditorías en curso, claves), accesible solo por rol y motivo, con trazabilidad.
- **Secreto fiscal y tributario municipal:** prohíbe difundir declaraciones o la situación individual de cada persona obligada al pago.

## 🏛️ Módulos de Operación Institucional

1. **Pilares Estratégicos:** Estado, proyectos y avance de los cuatro pilares.
2. **Gobierno y Roles:** Organigrama funcional, catálogo de roles del Ejecutivo y del Legislativo, matriz RACI y controles.
3. **Control de Gestión Directiva:** Supervisión de desempeño, tiempos de resolución e indicadores por pilar.
4. **Registro de Expedientes y Archivo Histórico:** Caratulado, derivación y custodia de trámites administrativos.
5. **Proyectos y Adhesiones:** Ciclo de vida de programas provinciales, nacionales, provisionales y municipales.
6. **Ordenamiento Tributario y Rentas:** Determinación transparente de tasas, consulta del titular autenticado y comprobantes oficiales, sin exposición pública de deudas individuales.
7. **Administración Financiera, Presupuesto y Gastos:** Circuito legal en 4 etapas (*Reserva* → *Compromiso* → *Devengado* → *Orden de Pago*) y proveedores.
8. **Patrimonio Municipal y Parque Automotor:** Inventario de bienes inmuebles/muebles (QR), control de maquinaria, combustible y stock de depósito.
9. **Atención Territorial e Incidencias:** Clasificación, despacho y resolución de trabajos de conservación urbana.
10. **Padrón Unificado de Personas y Establecimientos:** Registro institucional seudonimizado de habitantes, inmuebles, comercios y establecimientos, con acceso interno por rol, motivo y auditoría.

---

## 🛠️ Fundamento Técnico y Soberanía de Datos

* **Arquitectura:** Diseñada con estándares abiertos e interoperables para garantizar la migración y continuidad del archivo público a través del tiempo.
* **Interfaz de Usuario:** Limpia, sobria, de alta legibilidad e institucionalidad.
* **Persistencia prevista:** Base de datos relacional orientada a la integridad referencial y auditoría inmutable de operaciones.

### Estado del prototipo

La versión actual es un **prototipo funcional estático** que permite demostrar los circuitos centrales: pilares, expedientes, proyectos y adhesiones, rentas, patrimonio, incidencias y padrón. Para operación real requiere backend, base de datos persistente, autenticación por roles, auditoría inmutable y adjuntos documentales, conforme al [análisis y aplicación](docs/analisis_aplicacion_controlmuni_4_pilares.md).

---

## 💻 Ejecución del Sistema

Abrir `index.html` en cualquier navegador web estándar o iniciar mediante servidor web local (`npx serve .` o Node.js).