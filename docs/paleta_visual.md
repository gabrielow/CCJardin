# Paleta visual
**La Libertad Avanza Misiones – Jardín América**

> **Tipo:** Herramienta · **Estado:** aplicada a la demo, sujeta a aprobación de la conducción · **Versión:** 0.2 · **Fecha:** 2026-12-09
>
> **Documento de propuesta política.** Autoría: La Libertad Avanza Misiones – Jardín América. No es un documento oficial de la Municipalidad de Jardín América.

Inspiración: el paisaje de Misiones. **Verde de la selva**, **tierra colorada** y **flor violeta del jacarandá**.

---

## 1. Paleta principal

### Verde Misiones (identidad)

| Nombre | Hex | Uso |
|---|---|---|
| Verde 900 | `#0F3D2C` | Títulos, texto de marca, encabezados. |
| Verde 700 | `#14603F` | Color primario: botones, enlaces de sección, cabeceras. |
| Verde 600 | `#1A7350` | Hover, acentos, series de datos. |
| Verde 100 | `#E4EFE8` | Fondos suaves, filas destacadas. |

### Tierra colorada (arraigo y alerta)

| Nombre | Hex | Uso |
|---|---|---|
| Tierra 700 | `#8C3120` | Texto de alerta crítica, íconos de riesgo. |
| Tierra 600 | `#A03A26` | Acento territorial, obra pública, indicadores de riesgo. |
| Tierra 100 | `#F6E7E2` | Fondo de avisos y observaciones. |

### Jacarandá (datos y transparencia)

| Nombre | Hex | Uso |
|---|---|---|
| Violeta 700 | `#574787` | Texto sobre fondo claro, gráficos de control. |
| Violeta 600 | `#6B57A5` | Enlaces, datos abiertos, series secundarias. |
| Violeta 100 | `#ECE8F6` | Fondo de tableros y citas. |

### Neutros (estructura)

| Nombre | Hex | Uso |
|---|---|---|
| Papel | `#FBF8F3` | Fondo principal. |
| Arena | `#F6F1E7` | Fondo alterno, tarjetas. |
| Línea | `#D9D1C3` | Bordes y separadores. |
| Gris | `#5B665E` | Texto secundario. |
| Tinta | `#20261F` | Texto principal. |
| Blanco | `#FFFFFF` | Superficies y texto sobre color. |

### Estados

| Estado | Color | Fondo | Regla |
|---|---|---|---|
| Éxito / conforme | `#14603F` | `#E4EFE8` | Siempre con ícono o texto. |
| Advertencia | `#8A5A12` | `#FBF0D9` | No usar solo color. |
| Riesgo / observado | `#8C3120` | `#F6E7E2` | No usar solo color. |
| Información | `#574787` | `#ECE8F6` | No usar solo color. |

## 2. Proporción de uso

Regla 60–25–10–5 para mantener una identidad sobria:

- **60 %** neutros (papel, arena, blanco).
- **25 %** verde Misiones.
- **10 %** violeta jacarandá.
- **5 %** tierra colorada.

La tierra colorada es acento, no fondo dominante: en grandes superficies resulta pesada y reduce la legibilidad.

## 3. Accesibilidad (contraste WCAG sobre papel `#FBF8F3`)

| Combinación | Contraste | Nivel |
|---|---|---|
| Tinta sobre papel | 14.6:1 | AAA |
| Verde 900 sobre papel | 11.5:1 | AAA |
| Verde 700 sobre papel | 7.1:1 | AAA |
| Tierra 700 sobre papel | 7.7:1 | AAA |
| Violeta 700 sobre papel | 7.5:1 | AAA |
| Gris sobre papel | 5.7:1 | AA |
| Violeta 600 sobre papel | 5.6:1 | AA |
| Verde 600 sobre papel | 5.5:1 | AA |
| Blanco sobre Verde 700 | 7.6:1 | AAA |
| Blanco sobre Tierra 600 | 6.7:1 | AA |
| Blanco sobre Violeta 700 | 7.9:1 | AAA |
| Blanco sobre Violeta 600 | 6.0:1 | AA |

Reglas:

- Texto normal: mínimo 4.5:1. Texto grande: mínimo 3:1.
- Verde y tierra juntos no son un código de estado válido para personas con daltonismo rojo-verde: siempre acompañar con texto o ícono.
- No transmitir información solo por color.

## 4. Reglas de uso

1. El verde es la identidad; la tierra, el acento local; el violeta, la información y el control.
2. Fondos claros para lectura prolongada; color intenso para jerarquía y acción.
3. Un solo color primario por pantalla o pieza.
4. No usar degradados llamativos ni combinaciones de alto impacto.
5. En gráficos, ordenar las series: verde 700 → violeta 600 → tierra 600 → gris → verde 600.

## 5. Variables CSS

```css
:root {
  --verde-900: #0F3D2C;
  --verde-700: #14603F;
  --verde-600: #1A7350;
  --verde-100: #E4EFE8;

  --tierra-700: #8C3120;
  --tierra-600: #A03A26;
  --tierra-100: #F6E7E2;

  --violeta-700: #574787;
  --violeta-600: #6B57A5;
  --violeta-100: #ECE8F6;

  --papel: #FBF8F3;
  --arena: #F6F1E7;
  --linea: #D9D1C3;
  --gris: #5B665E;
  --tinta: #20261F;
  --blanco: #FFFFFF;

  --exito: #14603F;
  --exito-fondo: #E4EFE8;
  --advertencia: #8A5A12;
  --advertencia-fondo: #FBF0D9;
  --riesgo: #8C3120;
  --riesgo-fondo: #F6E7E2;
  --info: #574787;
  --info-fondo: #ECE8F6;
}
```

## 6. Auditoría de la paleta

**Fortalezas**

1. **Coherencia territorial:** el verde representa la selva misionera, la tierra colorada el arraigo local y el violeta la flor del jacarandá. Son tres referencias reconocibles y no genéricas.
2. **Accesibilidad:** las combinaciones principales superan AA y la mayoría llega a AAA (sección 3).
3. **Sobriedad:** los neutros cálidos permiten lectura prolongada y evitan el aspecto de folleto.

**Observaciones**

1. **Daltonismo:** verde y tierra pueden confundirse. Nunca deben ser el único código de estado; siempre con texto o ícono.
2. **Proporción:** la tierra colorada solo funciona como acento. En fondos grandes reduce legibilidad y se vuelve pesada.
3. **Semántica de pilares:** los colores por pilar de la demo son demostrativos, no un sistema de marca validado.
4. **Identidad partidaria:** el violeta es la firma visual asociada a La Libertad Avanza. El uso de logos, tipografías y símbolos oficiales requiere autorización y el manual de marca de la conducción provincial (regla R-23).
5. **Tipografía:** la demo cargaba Google Fonts desde un servidor externo, lo que expone la IP de las personas visitantes. Se retiró y se usa tipografía del sistema.
6. **Paleta clara vs. interfaz:** la paleta documentada es para superficies claras. La demo usa una adaptación oscura para lectura en pantalla y estética de campaña.

## 7. Marca LLA (manual de marca)

**Fuente:** `Manual de marca LLA.pdf` provisto por el equipo (título interno: “Manual de marca LLA logo violeta”).

**Colores de marca identificados en el manual:**

| Referencia | Aproximación hex | Uso propuesto |
|---|---|---|
| PANTONE 2745 C | `#280071` | Violeta principal de marca; barra lateral de la demo. |
| PANTONE 2765 C | `#201547` | Violeta profundo secundario; fondos y contraste. |

> **Advertencia:** las conversiones de Pantone a hex varían entre fuentes y no son oficiales. El valor exacto debe confirmarse con la conducción provincial y su manual impreso. El manual también referencia tipografías Montserrat, Gotham y Lato; Gotham es una fuente licenciada y no se distribuye en este repositorio.

**Regla de uso:** no se reproduce el logotipo ni los símbolos del partido en este repositorio. Solo se usan colores y criterios tipográficos, conforme a la regla R-23 (autorización de la conducción provincial).

## 8. Tema claro aplicado a la demo

**Aplicado el 2026-12-09** en `css/styles.css`, `js/app.js` y `demo.html` (prototipo). Es reversible con el control de versiones.

Criterio: fondo claro para transmitir claridad y transparencia; verde Misiones como identidad territorial; violeta jacarandá como firma partidaria y color de información; tierra colorada solo como acento. La barra lateral usa el **violeta de marca LLA** (`#280071`, aproximación de Pantone 2745 C).

| Token | Hex | Uso en la demo |
|---|---|---|
| Fondo | `#F6F1E7` | Fondo general (arena) |
| Tarjeta | `#FFFFFF` | Paneles y tarjetas |
| Barra lateral | `#280071` | Navegación (violeta de marca LLA) |
| Borde | `#D9D1C3` | Separadores |
| Texto principal | `#20261F` | Contenido |
| Texto secundario | `#5B665E` | Ayudas |
| Verde Misiones | `#14603F` | Primario, éxito, pilar Cuentas claras |
| Violeta Jacarandá | `#574787` | Secundario, información, firma partidaria |
| Tierra colorada | `#8C3120` | Acento, advertencia, educación |
| Riesgo | `#A03A26` | Alertas, salud |

**Contrastes verificados:** texto principal sobre fondo 13.7:1 · sobre tarjeta 15.5:1 · verde 6.7:1 · violeta 7.0:1 · tierra 7.2:1 · riesgo 6.0:1 · texto secundario 5.3:1 · botón verde con blanco 7.6:1 · botón tierra con blanco 6.7:1 · texto de la barra lateral sobre violeta 14.4:1 · verde de acento sobre violeta 9.1:1.

**Auditoría automática:** se recorrieron las 10 secciones de la demo y se calculó el contraste de cada texto visible contra su fondo efectivo. Resultado: **0 problemas** por debajo de AA. Sin errores de consola. `node --check js/app.js` sin errores.

**Tipografía:** se retiró Google Fonts y se usa la tipografía del sistema, sin pedidos a servidores externos.

**Pendiente de aprobación:** la conducción provincial debe validar la identidad visual y cualquier uso de símbolos del partido. La demo es una propuesta, no una pieza oficial de campaña.

La vista previa en `paleta_visual.html` muestra la paleta clara de referencia.
