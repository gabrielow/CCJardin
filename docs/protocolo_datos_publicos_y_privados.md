# Estandarización y Protocolos de Administración de Datos Públicos y Privados

> **Documento técnico de referencia.** Autoría: La Libertad Avanza Misiones – Jardín América. No es un documento oficial de la Municipalidad de Jardín América. · **Tipo:** Marco técnico de datos · **Estado:** referencia legal y técnica (no es eje de campaña) · **Versión:** 0.1 · **Fecha:** 2026-12-09

**La Libertad Avanza Misiones – Jardín América** · Propuesta para la Municipalidad de Jardín América, Provincia de Misiones, Argentina
**Sistema de Ordenamiento y Gestión Municipal (ControlMuni)**

---

## 1. Declaración de Principios de Gobernanza de Datos

El manejo de la información en una **institución pública de vida infinita** debe equilibrar dos imperativos fundamentales: la **transparencia activa y acceso público a los actos de gobierno** por un lado, y la **protección rigurosa de la privacidad y datos personales de las personas** por el otro.

Este protocolo establece los criterios de clasificación, estándares de seguridad, niveles de acceso y reglas de publicación de los datos administrados por la Municipalidad de Jardín América.

> **Estado de implementación:** las medidas técnicas de este protocolo (autenticación por roles, cifrado, log inmutable, bóveda de identidad) son **requisitos para la puesta en producción**. La demo pública es estática, no contiene datos personales reales y no implementa esas capacidades.
>
> **Naturaleza y alcance:** estas reglas se aplican a **todos** los datos municipales, con o sin gestión online de trámites. No son una propuesta de campaña: son **obligaciones legales** (Ley 25.326, secreto fiscal y tributario, normativa provincial aplicable) que se presumen de cumplimiento. La Municipalidad de Jardín América es la responsable del tratamiento; la implementación corresponde al municipio.

---

## 2. Clasificación y Taxonomía de Datos Municipales

```
                             ┌───────────────────────────────────┐
                             │    DATOS MUNICIPALES REPOSITORIO  │
                             └─────────────────┬─────────────────┘
                                               │
      ┌────────────────────────────────────────┼────────────────────────────────────────┐
      ▼                                        ▼                                        ▼
┌───────────────────────────┐    ┌───────────────────────────┐    ┌───────────────────────────┐
│ DATOS PÚBLICOS            │    │ DATOS PRIVADOS / SENSIBLES│    │ DATOS RESTRINGIDOS        │
│ (Libre Acceso Virtual)    │    │ (Protección Rigurosa)     │    │ (Uso Interno Legal)       │
├───────────────────────────┤    ├───────────────────────────┤    ├───────────────────────────┤
│ • Ordenanzas y Decretos.  │    │ • DNI, teléfono, email.   │    │ • Borradores de dictamen. │
│ • Costo real de obras.    │    │ • Cuentas bancarias.      │    │ • Estrategia de juicios.  │
│ • Presupuesto y Balances. │    │ • Datos de vulnerabilidad.│    │ • Auditoría de fondos.    │
│ • Licitaciones y padrón   │    │ • Legajos de salud.       │    │ • Claves de seguridad.    │
│   de normativas.          │    │                           │    │                           │
└───────────────────────────┘    └───────────────────────────┘    └───────────────────────────┘
```

### 2.1. Datos Públicos (Acceso Libre y Transparencia Activa)
Son aquellos datos relativos a la actuación institucional, norma jurídica, inversión de fondos públicos y uso del patrimonio municipal. Son de libre consulta por cualquier persona sin necesidad de justificar motivo.

* **Padrón de Normativas:** Ordenanzas del Deliberante, Decretos del Ejecutivo y Resoluciones Municipales.
* **Información Financiera y Presupuestaria:** Presupuesto Anual, Balances de Ejecución, Cuadro de Sumas y Saldos y Rendiciones de Cuentas.
* **Obra Pública e Inversiones:** Desglose del costo real en materiales y logística por obra, pliegos licitatorios y actas de adjudicación.
* **Inventario Patrimonial Público:** Bienes inmuebles propiedad del municipio, inventario del parque automotor y dependencias oficiales.

### 2.2. Datos Privados y Sensibles (Protección Rigurosa de Personas)
Son aquellos datos pertenecientes a la esfera íntima o personal de las personas con obligaciones tributarias municipales y del personal municipal, protegidos por la normativa de protección de datos personales.

* **Datos de Identificación Personal:** DNI, CUIT, domicilio particular, número de teléfono, dirección de correo electrónico privado.
* **Datos Financieros Privados:** Números de CBU/Cuentas bancarias de personas con obligaciones tributarias municipales o de proveedores, estados de deuda personales.
* **Datos de Vulnerabilidad Social:** Expedientes de asistencia social, subsidios de salud o registros de familias en situación de vulnerabilidad.
* **Legajos de Salud e Historial Laboral:** Informes médicos del personal municipal o licencias por enfermedad.

### 2.3. Datos Restringidos de Uso Interno y Legal
Son aquellos datos de trabajo administrativo cuya divulgación prematura pueda comprometer procesos legales o la seguridad institucional.

* **Actuaciones Sumariales e Inspecciones en Curso:** Expedientes de fiscalización e inspección en trámite previo a notificación formal.
* **Estrategia Jurídica Municipal:** Dictámenes y defensas de la Municipalidad en juicios donde sea parte.
* **Claves e Infraestructura de Seguridad:** Registros de auditoría de claves, firmas digitales y credenciales de acceso al sistema.

---

## 3. Protocolos de Seguridad y Protección de Datos Privados

### 3.1. Control de Acceso Basado en Roles (RBAC)
- El acceso a datos privados de personas con obligaciones tributarias municipales está restringido exclusivamente al personal municipal autorizado de la secretaría u oficina competente para el trámite.
- Todo acceso a un dato privado requiere autenticación obligatoria y queda registrado en el historial de auditoría inmutable.

### 3.2. Anonimización en Reportes Públicos y Estadísticos
- Las estadísticas públicas, indicadores de recaudación o tableros territoriales difundidos a la comunidad utilizarán datos disociados o agregados.
- Se prohíbe la publicación de listados públicos que vinculen nombres completos de personas físicas con montos de deudas individuales o situaciones de vulnerabilidad social.

### 3.3. Prohibición de Cesión o Comercialización de Datos
- Se prohíbe de forma absoluta la cesión, venta, transferencia o uso de las bases de datos de personas con obligaciones tributarias municipales de Jardín América para fines comerciales, publicitarios o ajenos a la función pública municipal.

### 3.4. Padrón Unificado de Personas y Establecimientos: Privacidad por Diseño
El **Padrón Unificado de Personas y Establecimientos** es el registro maestro de personas físicas, comercios, establecimientos educativos, efectores de salud y organizaciones de la ciudad. Por reunir datos personales y situación tributaria, se rige por las siguientes reglas obligatorias:

1. **Separación de capas.** La identidad se guarda en una bóveda restringida, separada del registro operativo. El padrón operativo solo expone un **código seudónimo** (por ejemplo `VE-0001`, `EST-0003`, `ORG-0001`), el tipo de sujeto, la zona, la categoría o rubro y la situación administrativa.
2. **Vista pública agregada.** La ciudadanía accede únicamente a totales y porcentajes (empadronados, al día, en regularización, vencidos, distribución por zona y rubro). Nunca se publican listados que permitan identificar a una persona o establecer su deuda.
3. **Datos nunca públicos.** Nombre y apellido, DNI/CUIT, domicilio exacto, número de partida, teléfono, correo, CBU y montos de deuda individual **no se publican**, no se indexan en buscadores y no se incluyen en datos abiertos.
4. **Acceso interno por rol y motivo.** Solo roles habilitados (Rentas, Auditoría interna, Concejo con competencia, Asesoría Legal) pueden consultar datos individuales. Cada consulta exige autenticación, un motivo declarado y genera un asiento de auditoría con fecha, hora, usuario, rol y registro consultado.
5. **Sin búsqueda abierta por DNI.** El sitio público no ofrece búsqueda por documento, CUIT o partida. El titular consulta su propia situación mediante autenticación; el resto de los accesos son internos y auditados.
6. **Minimización y finalidad.** Cada área recibe solo los campos necesarios para su función. Los datos no se reutilizan para fines distintos del trámite que los originó.
7. **Trazabilidad inalterable.** Altas, modificaciones, consultas y bajas se registran en un log inmutable. La auditoría no puede editarse ni eliminarse desde la interfaz de negocio.

> **Regla de publicación:** si un reporte permite reconstruir la identidad o la deuda de una persona o establecimiento, no es un dato público: es un dato restringido. Ante la duda, se agrega y se disocia.

### 3.5. Base Normativa
- **Ley 25.326 de Protección de Datos Personales** y su reglamentación: consentimiento, finalidad, minimización, seguridad y derechos de acceso, rectificación y supresión.
- **Secreto fiscal y tributario municipal:** las declaraciones y la situación individual de cada persona obligada al pago no pueden difundirse.
- **Acceso a la información pública:** se garantiza sobre actos de gobierno, presupuesto, obra y normativa; no sobre datos personales ni situación tributaria individual. Se toma como referencia la Ley 27.275 y se debe verificar la normativa provincial y municipal aplicable, incluida la adhesión o el régimen local vigente.
- **Principio de proporcionalidad:** la transparencia se satisface con datos agregados y disociados, sin exponer a las personas.


---

## 4. Protocolos de Estandarización de Datos Públicos (Gobierno Abierto)

### 4.1. Formatos Abiertos e Interoperables
- La información pública se publicará en el Portal Virtual Institucional en formatos estructurados abiertos que permitan su descarga, lectura y verificación por parte de la ciudadanía y de personas investigadoras.

### 4.2. Indexación y Buscador Abierto Institucional
- Clasificación de ordenanzas y resoluciones mediante etiquetas estandarizadas (Tema, Año, Número, Dependencia Emisora), permitiendo búsquedas inmediatas y precisas sin trabas burocráticas.

---

## 5. Derechos de Personas con Obligaciones Tributarias y Trazabilidad de Auditoría

### 5.1. Ejercicio de Derechos de Rectificación y Actualización
- Toda persona de Jardín América tiene derecho a verificar la exactitud de sus datos personales y tributarios asentados en el Padrón Unificado, y solicitar su actualización o rectificación gratuita mediante trámite estándar.

### 5.2. Trazabilidad Registral inmodificable (Audit Log)
- El sistema mantiene un registro automático e inalterable que asienta fecha, hora, usuario y acción realizada sobre cualquier dato (creación, modificación, consulta o baja), garantizando la transparencia de la actuación administrativa.

### 5.3. Derecho de Acceso del Titular
- El titular accede a su propia ficha mediante autenticación, sin necesidad de justificar el motivo, y puede descargar su situación y comprobantes. Ese acceso también se registra, para protegerlo de consultas indebidas de terceros.

---

## 6. Alcance de la Demostración Pública

- La aplicación publicada es una **demostración funcional estática**: no tiene backend, autenticación real, persistencia ni datos de personas.
- Todos los registros del padrón, expedientes y patrimonio son **sintéticos y seudonimizados**. No contienen nombres, documentos, domicilios ni montos reales.
- El "acceso interno" y la auditoría que se muestran son **simulaciones de interfaz** para explicar el modelo. No habilitan consultas reales ni sustituyen los controles de producción.
- La puesta en producción exige servidor municipal, RBAC, cifrado en tránsito y en reposo, bóveda de identidad separada, log inmutable y revisión de la Asesoría Legal.

