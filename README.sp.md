[ 🌐 عربي ](README.ar.md) | [ 🇩🇪 Deutsch ](README.de.md) | [ 🇫🇷 Français ](README.fr.md) | [ 🇳🇱 Nederlands ](README.nl.md) | [ 🇪🇸 Español ](README.sp.md) | [ 🇬🇧 English ](README.md)

# Construction Estimating & BOQ Pricing Excel Template (Free Web Cost Calculator) — Automated Bid Sheet, Unit Rate Library & Margin Analyzer

<p align="center">
  <img width="1425" height="790" alt="Plantilla Excel de estimación de construcción y calculadora de precios BOQ gratuita en línea, con panel que incluye biblioteca de costes unitarios y analizador de margen de beneficio" title="Panel de la estación de trabajo Excel para estimación de construcción y valoración de BOQ" src="https://github.com/user-attachments/assets/ae9b71b7-b444-4cc5-8caa-1b92d94af7f2" />
</p>

[![Licencia: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)
![Estación de trabajo Excel: licencia de pago único](https://img.shields.io/badge/Excel%20Template-One--Time%20License-1E3A8A.svg)
![Demo interactiva: calculadora BOQ web gratuita](https://img.shields.io/badge/Web%20Calculator-Free%20Browser%20Sandbox-217346.svg)
![Con mantenimiento activo](https://img.shields.io/badge/Status-Actively%20Maintained%20%26%20Updated-0284C7.svg)
![Privacidad de datos: archivo Excel local sin conexión al 100%](https://img.shields.io/badge/Privacy-100%25%20Local%20Offline%20File-0F766E.svg)

**Convierte cualquier lista de cantidades (BOQ) sin procesar del cliente en una oferta de construcción defendible y protegida contra pérdidas de rentabilidad en cuestión de minutos — sin escribir fórmulas de Excel ni pagar $300+/month por un software de estimación complejo.**

Diseñado específicamente para **contratistas pequeños y medianos, estimadores junior y subcontratistas especializados** que necesitan la disciplina de estimación de nivel 1 en un archivo Excel simple, listo para usar. Organiza una sola vez tus tarifas de materiales, mano de obra, equipos y subcontratistas, vincula automáticamente las partidas del BOQ del cliente, separa los gastos generales y el riesgo del beneficio real y exporta presupuestos de proyecto WBS limpios, listos para el control de obra o la importación en Procore.

> ### Empieza en 60 segundos: prueba la lógica gratis o descarga la estación de trabajo completa sin conexión
>
> - 🌐 **Prueba la lógica de precios ahora (gratis · sin registro · entorno de pruebas en el navegador):** [**Inicia la calculadora de costes BOQ en línea gratuita**](https://hyvoid.github.io/construction-estimating/) — ideal para aprender cómo funciona la estimación basada en ensamblajes y para probar precios unitarios rápidamente en línea.
> - 📥 **Valora ofertas reales de clientes sin conexión (estación de trabajo Excel completa con 8 pestañas · compra única):** [**Descubre todas las funciones y consigue la plantilla Excel de producción (.xlsx) en Theseus Workshop**](https://theseusworkshop.com/l/prkvr?utm_source=github&utm_medium=GitHub%20README) — diseñada para licitaciones ilimitadas, bibliotecas locales permanentes de costes unitarios, paneles de margen para directivos y exportaciones de presupuesto WBS listas para Procore. **Sin suscripciones, privacidad de datos local al 100% y garantía de devolución de dinero de 30 días.**

---

## Por qué los contratistas pequeños y los principiantes pierden dinero silenciosamente en sus ofertas (los 4 puntos ciegos del sector)

La mayoría de las pérdidas en la estimación no ocurren porque alguien haya olvidado cómo usar una calculadora. Ocurren porque **las hojas de cálculo informales ocultan cuatro leyes fundamentales de la fijación de precios en la construcción**.

Ya sea que estés valorando tu primera licitación comercial o cotizando tu quincuagésima reforma, estos son los puntos ciegos exactos que drenan el beneficio del contratista—y cómo esta estación de trabajo los corrige todos automáticamente:

| Punto ciego del principiante (lo que suele ocurrir) | La realidad real del sector | Cómo esta herramienta lo resuelve automáticamente |
|---|---|---|
| **1. Cotizar precios a tanto alzado por «corazonada»** | Un único precio por metro cuadrado oculta si el hormigón, las horas de cuadrilla, los equipos o los subcontratistas están devorando tu margen cuando cambian los precios de mercado. | **Biblioteca de ensamblajes basada en recursos:** Descompone cada actividad de trabajo en factores de coste transparentes: Material, Mano de obra, Equipos y Subcontratación. |
| **2. Tratar cada licitación como una hoja de cálculo completamente nueva** | Los equipos pequeños consumen el 60%–80% del tiempo de preparación de la oferta reconstruyendo las mismas fórmulas y buscando en carpetas antiguas las tarifas del año pasado. | **Base de datos reutilizable de costes y ensamblajes:** Guarda una sola vez recetas de coste probadas y vincúlalas a cualquier formato de BOQ del cliente, sin reformatear ni romper los `VLOOKUP`. |
| **3. Mezclar gastos generales, riesgo y beneficio en un único recargo plano** | Añadir al azar un «15% extra» suele olvidar los gastos generales de obra o la contingencia—convirtiendo una oferta que parece rentable sobre el papel en una pérdida de flujo de caja en la obra. | **Motor paramétrico de margen y riesgo:** Separa el coste directo, los gastos generales de obra, la contingencia y el margen objetivo en controles centralizados y ajustables. |
| **4. Ganar la licitación y luego perder el control en la obra** | Las tarifas de licitación del cliente son precios de venta compuestos, no presupuestos de obra. Sin desglosarlos en categorías de recursos, los equipos de obra trabajan a ciegas. | **Descomposición automática del presupuesto WBS:** Reconstruye las estimaciones compuestas del BOQ en presupuestos de Material, Mano de obra, Equipos y Subcontratación, listos para el seguimiento de costes o para Procore. |

---

## Veamos la lógica del sector en acción: valoración de una losa de hormigón de $1,000\text{ m}^2$

No necesitas un título en medición de cantidades para valorar como un estimador comercial experimentado. Recorre este ejemplo real para ver la diferencia exacta entre **adivinar una tarifa** y **diseñar una oferta rentable**.

**La solicitud del cliente:** tu cliente envía un BOQ que contiene la partida `1.1` — *Losa de hormigón armado de 150 mm*, Cantidad: **$1,000\text{ m}^2$**.
La configuración de tu empresa es: **Gastos generales = 10%**, **Contingencia = 5%**, **Recargo de margen objetivo = 12%**.

### Paso A: Construir el coste directo transparente (nivel de ensamblaje)
En lugar de adivinar «90 euros por metro cuadrado», el libro de Excel extrae cinco tarifas de recursos estandarizadas de tu biblioteca local de costes:

| Componente de coste | Uso de recursos (por $\text{m}^2$) | Precio unitario | Coste directo (por $\text{m}^2$) | Presupuesto directo total del proyecto ($1,000\text{ m}^2$) |
|---|---:|---:|---:|---:|
| Hormigón (material) | $0.15\text{ m}^3$ | USD 150.00 / $\text{m}^3$ | USD 22.50 | USD 22,500.00 |
| Acero de refuerzo (material) | $0.012\text{ t}$ | USD 1,200.00 / t | USD 14.40 | USD 14,400.00 |
| Encofrado (material / sistema) | $1.00\text{ m}^2$ | USD 18.00 / $\text{m}^2$ | USD 18.00 | USD 18,000.00 |
| Mano de obra de la cuadrilla (mano de obra) | $0.35\text{ hr}$ | USD 35.00 / hr | USD 12.25 | USD 12,250.00 |
| Bombeo de hormigón (equipos/subcontratación) | $0.15\text{ m}^3$ | USD 25.00 / $\text{m}^3$ | USD 3.75 | USD 3,750.00 |
| **Coste directo base del ensamblaje** | | | **USD 70.90 / $\text{m}^2$** | **USD 70,900.00** |

### Paso B: Separar los costes indirectos, el riesgo y el beneficio (nivel comercial)
A continuación, el motor de estimación aplica tus reglas comerciales de forma clara y secuencial:

| Capa de precio | Lógica de la fórmula | Total del proyecto | Equivalente por $\text{m}^2$ | ¿Qué te indica esto? |
|---|---|---:|---:|---|
| **1. Coste directo de construcción** | $1,000 \times 70.90$ | USD 70,900.00 | USD 70.90 | Coste real de obra para construir la losa |
| **2. Gastos generales de obra y de empresa (10%)** | $70,900 \times 10\%$ | USD 7,090.00 | USD 7.09 | Supervisión, seguro, apoyo administrativo |
| **3. Contingencia (5%)** | $70,900 \times 5\%$ | USD 3,545.00 | USD 3.55 | Colchón para desperdicio, clima o variaciones de precio |
| **Subtotal de equilibrio** | Directo + gastos generales + riesgo | **USD 81,535.00** | **USD 81.54** | **Tu precio mínimo de aceptación (beneficio cero)** |
| **4. Margen comercial (12%)** | $81,535 \times 12\%$ | USD 9,784.20 | USD 9.78 | Beneficio planificado para esta partida |
| **Precio de venta final de la licitación** | Subtotal + margen | **USD 91,319.20** | **USD 91.32** | **Lo que presentas en el BOQ del cliente** |

### Por qué esto cambia tu forma de licitar para siempre
En menos de un minuto, obtienes tres ideas de nivel directivo que las hojas manuales nunca muestran:
1. **Confianza inmediata en la negociación:** si el cliente pide un descuento, sabes de inmediato que cualquier valor por debajo de **USD 81.54 / $\text{m}^2$** pierde dinero.
2. **Palanca con los proveedores:** el hormigón y el encofrado representan el **57%** de tu coste directo—negociar un 5% de descuento en esos dos presupuestos aumenta el beneficio al instante.
3. **Cero retrabajos después de la adjudicación:** el mismo día en que ganas el trabajo, el libro ya tiene tu presupuesto de recursos de **USD 70,900** separado limpiamente en códigos de Material, Mano de obra y Equipos.

---

## Flujo de trabajo listo para usar: del BOQ sin procesar del cliente a la presentación de la oferta en 4 pasos

Diseñado para la rapidez y cero frustraciones con Excel. Cada búsqueda dinámica, cada acumulación automática y cada reparto de presupuesto ya está cableado dentro del libro—**nunca tendrás que escribir fórmulas ni arrastrar celdas hacia abajo.**

1. **Configura tus reglas comerciales (`01_Settings`):** introduce los porcentajes de gastos generales, riesgo y margen objetivo de tu proyecto. ¿Necesitas probar una oferta más ajustada para ganar a un competidor? Modifica una celda y observa cómo se recalcula toda la licitación al instante.
2. **Pega el BOQ del cliente (`04_Tender_Import`):** copia y pega cuatro columnas estándar directamente desde la hoja del cliente: *Número de partida, Descripción, Cantidad* y *Unidad*. La numeración original del cliente se mantiene intacta al 100%.
3. **Asigna ensamblajes estandarizados (`05_Tender_Mapping`):** elige el `Assembly ID` interno correspondiente para cada fila del BOQ. Las partidas sin asignar se marcan automáticamente como `"Waiting for Mapping..."` para que nada se cuele sin precio.
4. **Revisa el panel de margen y exporta los presupuestos (`08_Tender_Dashboard` & `07_Procore_Export`):** audita el precio total de tu oferta, el margen bruto y la mezcla de materiales/mano de obra/equipos en un panel ejecutivo limpio—y exporta el presupuesto WBS por recursos cuando ganes el contrato.

---

## Elige tu configuración: entorno web gratuito frente a estación de trabajo Excel sin conexión frente a SaaS empresarial

Creamos la **calculadora web gratuita** para que puedas verificar la lógica de estimación sin ningún riesgo antes de gastar un solo euro. Cuando estés listo para gestionar licitaciones reales y construir tu propia base de datos de precios privada, la **estación de trabajo Excel sin conexión** te ofrece el 90% de la disciplina de una estimación empresarial por una fracción mínima del coste:

| Necesidad de funciones y flujo de trabajo | Calculadora web en línea gratuita | **Estación de trabajo Excel sin conexión (Theseus Workshop)** | SaaS de estimación empresarial ($300+/mo) |
|---|---|---|---|
| **Mejor uso** | Probar la lógica de ensamblajes y prácticas rápidas puntuales | **Licitaciones reales diarias, contratistas de PYMES y bibliotecas de costes reutilizables** | Grandes empresas de nivel 1 con departamentos de estimación dedicados |
| **Guardar tu propia biblioteca reutilizable de costes y ensamblajes** | Solo durante la sesión | **Activo de empresa `.xlsx` local permanente** | Requiere suscripción en la nube |
| **Gestionar BOQ completos del cliente (cientos–miles de filas)** | Vista limitada de prueba rápida | **Importación de BOQ totalmente automatizada, seguimiento de cobertura y acumulación** | Sí (curva de aprendizaje pronunciada) |
| **Panel ejecutivo de margen y mezcla de costes** | Vista previa resumida | **Panel completo de revisión comercial visual** | Sí |
| **Descomposición del presupuesto WBS lista para Procore** | — | **Exportación automatizada del presupuesto por recursos incluida** | Suele requerir complemento de pago |
| **Privacidad de datos (presupuestos de subcontratistas y márgenes)** | Sesión local en el navegador | **100% sin conexión en tu propio ordenador (riesgo nulo en la nube)** | Almacenado en servidores del proveedor |
| **Modelo de precios** | **$0 gratis** | **Compra única de bajo coste (sin tarifas recurrentes)** | $3,000–$10,000+ / year |

> 👉 **¿Listo para ahorrar horas en tu próxima licitación?** [**Descubre la estación de trabajo completa de estimación de construcción en Excel en Theseus Workshop**](https://theseusworkshop.com/l/prkvr?utm_source=github&utm_medium=GitHub%20README) *(pago único · descarga inmediata del `.xlsx` · garantía de devolución de 30 días sin preguntas)*
>
> 🌐 **¿Todavía estás explorando?** [**Prueba primero la calculadora gratuita del navegador**](https://hyvoid.github.io/construction-estimating/)

---

## Para quién está diseñada esta herramienta (y cuándo la necesitas hoy)

Este libro está diseñado para profesionales que quieren **claridad comercial rápida y fiable sin inflado de software**:

- **Contratistas generales pequeños y medianos:** estandariza la licitación comercial, residencial y de reformas en todo tu equipo en lugar de empezar con una hoja en blanco en cada solicitud de propuesta.
- **Estimadores junior y licitadores primerizos:** evita errores de fórmula que pueden frenar tu carrera y entrega de inmediato desgloses de oferta estructurados y auditables que impresionan a directores de proyecto y clientes.
- **Subcontratistas de oficios especializados (hormigón, MEP, pladur, obra civil):** crea ensamblajes de oficio repetibles para que cotizar ámbitos recurrentes tarde 15 minutos en lugar de una tarde entera.
- **Medidores de cantidades y estimadores autónomos:** vincula formatos de BOQ de clientes inconsistentes con una biblioteca de precios interna limpia, ejecuta pruebas rápidas de sensibilidad del margen y entrega informes transparentes desde un archivo `.xlsx` local y portátil.
- **Equipos de preconstrucción y control de proyectos:** elimina la dolorosa entrega posterior a la adjudicación convirtiendo directamente las tarifas de licitación a tanto alzado en códigos de coste WBS estructurados y presupuestos de recursos M/L/E/S.

**Momentos de alta intención en los que esta herramienta se paga a sí misma desde el día 1:**
- Un cliente envía por correo un BOQ desconocido de 200 partidas con vencimiento en 48 horas, en plena temporada alta de licitaciones.
- Tus presupuestos históricos de proveedores y tarifas de mano de obra están atrapados en carpetas de proyectos antiguas y desordenadas.
- Un prestamista, socio o cliente pide ver el desglose real de coste frente a recargo detrás de tu oferta.
- Acabas de ganar un trabajo y necesitas convertir tu oferta ganadora en un presupuesto de obra de inmediato.

*Nota de alcance:* se trata de una estación de trabajo ágil de estimación y decisión comercial. Retoma justo después de que termina tu medición de cantidades (planos/BIM) y convierte cantidades sin procesar en ofertas ganadoras y presupuestos estructurados—sin pretender sustituir herramientas pesadas de medición BIM 3D ni sistemas ERP contables completos.

---

## Tres trampas costosas de la estimación (incluso los licitadores experimentados las pasan por alto)

Comprender estas tres trampas clásicas es lo que distingue a los contratistas rentables de los contratistas ocupados que se preguntan adónde fue a parar su dinero a fin de año.

### Trampa 1: Reutilizar una tarifa compuesta histórica sin revisar sus componentes
- **El error:** ver «Losa de hormigón — USD 70.90/$\text{m}^2$» del trabajo del año pasado y copiarla directamente en una nueva licitación.
- **Por qué falla:** una tarifa compuesta oculta cinco supuestos distintos (espesor, proporción de armado, complejidad del encofrado, productividad de la cuadrilla, bombeo). Si la nueva losa requiere un armado más pesado o un acceso a obra más difícil, copiar el antiguo importe a tanto alzado borra silenciosamente tu beneficio.
- **La solución:** almacena las tarifas como **ensamblajes** transparentes para que puedas verificar y ajustar factores de uso concretos en segundos, manteniendo actualizada de forma centralizada tu biblioteca de costes unitarios.

<details>
<summary>Ver la lógica de cálculo — Acumulación de componentes del ensamblaje</summary>

Para cada componente dentro de un ensamblaje:
$$\text{Extended Cost} = \text{Usage Factor} \times \text{Component Unit Rate}$$

El coste unitario directo del ensamblaje es la suma de sus componentes:
$$\text{Assembly Base Rate} = \sum \text{Extended Cost}$$

```excel
=XLOOKUP(
    C2:INDEX(C:C,COUNTA(C:C)),
    '02_Cost_Library'!A2:A10000,
    '02_Cost_Library'!H2:H10000,
    0
)
```

</details>

### Trampa 2: Aplicar el margen de beneficio solo al coste directo (olvidando la base de gastos generales y riesgo)
- **El error:** tomar el coste directo (USD 70,900) y sumar gastos generales (10%), riesgo (5%) y margen (12%) todos sobre exactamente la misma base de coste ($70,900 \times 27\% = 19,143$), lo que da **USD 90,043**.
- **Por qué falla:** los gastos generales y el riesgo son costes reales del proyecto que inmovilizan tu capital y tu supervisión. En una fijación de precios comercial secuencial, tu margen objetivo debe ganarse sobre la base de coste completa (directo + gastos generales + riesgo = USD 81,535), lo que da **USD 91,319.20**. En una sola partida, eso son **USD 1,276** que se quedan sobre la mesa; en una licitación de USD 1M, este error matemático silencioso cuesta más de **USD 18,000** en beneficio perdido.
- **La solución:** separa claramente coste directo, gastos generales, riesgo y margen en capas de fórmulas secuenciales controladas por `01_Settings`.

<details>
<summary>Ver la lógica de cálculo — Fijación de precios comercial secuencial</summary>

$$\text{Sell Price} = \text{Direct Cost} \times (1 + \text{Overhead Rate} + \text{Risk Rate}) \times (1 + \text{Margin Rate})$$

```excel
Overhead Amount      = Base Cost Total * Overhead Rate
Risk Allowance       = Base Cost Total * Risk Rate
Subtotal Before Margin = Base Cost Total + Overhead Amount + Risk Allowance
Margin Amount        = Subtotal Before Margin * Margin Rate
Final Sell Price     = Subtotal Before Margin + Margin Amount
```

*Nota:* este modelo secuencial aplica el porcentaje de margen configurado como recargo sobre el subtotal previo al margen (no como divisor sobre los ingresos finales), manteniendo los ajustes comerciales intuitivos y auditables.

</details>

### Trampa 3: Entregar el precio de venta de la licitación al equipo de obra como presupuesto del proyecto
- **El error:** exportar la tarifa de venta compuesta final (USD 91.32/$\text{m}^2$) directamente al seguimiento de costes de obra después de ganar la licitación.
- **Por qué falla:** primero, dar el precio de venta a los equipos de obra esconde tu colchón de beneficio dentro de su presupuesto de gasto. Segundo, una tarifa compuesta de losa no puede decirte si estás gastando demasiado en entregas de hormigón o en horas de mano de obra.
- **La solución:** retira automáticamente los recargos comerciales y descompón cada ensamblaje del BOQ asignado en **presupuestos de recursos directos**, clasificados por Material (`M`), Mano de obra (`L`), Equipos (`E`) y Subcontratación (`S`).

<details>
<summary>Ver la lógica de cálculo — Desglose del presupuesto por componentes</summary>

Para cada componente perteneciente a una partida del BOQ asignada:
$$\text{Component Budget} = \text{Tender Quantity} \times \text{Usage Factor} \times \text{Component Unit Rate}$$

| Categoría de coste | Código de exportación estándar |
|---|---|
| Material | `M` |
| Mano de obra | `L` |
| Equipos | `E` |
| Subcontratación | `S` |

</details>

---

## Arquitectura técnica y documentación de fórmulas

<details>
<summary><strong>Haz clic para expandir:</strong> arquitectura del libro de 8 pestañas, flujo de datos, fórmulas de Excel 365 y reglas de validación de datos (para revisores técnicos y profesionales de Excel)</summary>

### 1. Arquitectura del libro y flujo de datos controlado

El libro separa los datos maestros de coste, la lógica de estimación reutilizable, las entradas del BOQ específicas del proyecto, las reglas de precios y las salidas ejecutivas en 8 pestañas estructuradas:

**`01_Settings` $\rightarrow$ `02_Cost_Library` $\rightarrow$ `03_Assembly_Library` $\rightarrow$ `05_Tender_Mapping` $\rightarrow$ `06_Estimate_Engine` / `07_Procore_Export` $\rightarrow$ `08_Tender_Dashboard`**

| Hoja | Módulo | Responsabilidad principal | Rol de los datos |
|---|---|---|---|
| `01_Settings` | Configuración del sistema | Centraliza los parámetros de gastos generales, contingencia y margen. | Entrada manual |
| `02_Cost_Library` | Base de datos de costes estándar | Almacena precios unitarios estandarizados de materiales, mano de obra, equipos y subcontratación. | Entrada manual + tarifa base calculada |
| `03_Assembly_Library` | Fábrica de ensamblajes | Combina códigos de coste y factores de uso en ensamblajes de construcción reutilizables. | Entrada manual + búsqueda dinámica de componentes |
| `04_Tender_Import` | Entrada del BOQ del cliente | Conserva los números de partida, descripciones, cantidades y unidades originales del BOQ del cliente. | Pegado manual |
| `05_Tender_Mapping` | Puente BOQ a ensamblaje | Vincula las filas de licitación del cliente con los ID de ensamblaje internos y marca las partidas sin asignar. | Importación dinámica + selección + acumulación |
| `06_Estimate_Engine` | Motor de precios comercial | Calcula costes directos, gastos generales, asignación por riesgo, margen y tarifas de venta unitarias. | 100% basado en fórmulas |
| `07_Procore_Export` | Descomposición del presupuesto WBS | Despliega los ensamblajes asignados en códigos de coste y líneas de presupuesto M/L/E/S. | 100% basado en fórmulas |
| `08_Tender_Dashboard` | Vista de decisión ejecutiva | Muestra el valor total de la licitación, la exposición al coste directo, el % de margen y la mezcla de recursos. | Capa de informes automatizada |

```text
01_Settings
     │
     ▼
02_Cost_Library
     │
     ▼
03_Assembly_Library
     │
     ├─────────────────────────────┐
     ▼                             │
04_Tender_Import                   │
     │                             │
     ▼                             │
05_Tender_Mapping ◄────────────────┘
     │
     ├──────────────────────┐
     ▼                      ▼
06_Estimate_Engine     07_Procore_Export
     │                      │
     ▼                      ▼
08_Tender_Dashboard    Procore / Job-Cost Budget Import
```

### 2. Distinción entre los niveles clave de datos

| Nivel de datos | Identificador clave | Función en el sistema |
|---|---|---|
| **Nivel de componente** | `Cost Code` | Tarifa unitaria estandarizada de un único recurso subyacente (material, mano de obra, equipos o subcontratación). |
| **Nivel de ensamblaje** | `Assembly ID` | Paquete de trabajo de construcción reutilizable que combina varios códigos de coste y sus ratios de uso por unidad de salida. |

### 3. Plano de fórmulas de referencia (matrices dinámicas de Excel 365)

El libro de producción aprovecha las funciones modernas de matrices dinámicas de Excel 365 (`LET`, `FILTER`, `XLOOKUP`, `MAP`, `LAMBDA`, `REDUCE`, `HSTACK`, `VSTACK`) para que las filas se expandan automáticamente sin arrastrar fórmulas manualmente.

#### A. Biblioteca de costes — Tarifa base total (`02_Cost_Library!H2`)
```excel
=LET(
    active_rows, FILTER(A2:G10000, A2:A10000<>""),
    material, CHOOSECOLS(active_rows, 4),
    labor,    CHOOSECOLS(active_rows, 5),
    equip,    CHOOSECOLS(active_rows, 6),
    subcon,   CHOOSECOLS(active_rows, 7),
    material + labor + equip + subcon
)
```

#### B. Biblioteca de ensamblajes — Búsqueda dinámica y extensión de componentes (`03_Assembly_Library`)
```excel
/* Component Unit (E2) */
=XLOOKUP(C2:INDEX(C:C,COUNTA(C:C)), '02_Cost_Library'!A2:A10000, '02_Cost_Library'!C2:C10000, "Unknown Code")

/* Component Unit Rate (F2) */
=XLOOKUP(C2:INDEX(C:C,COUNTA(C:C)), '02_Cost_Library'!A2:A10000, '02_Cost_Library'!H2:H10000, 0)

/* Extended Cost (G2) */
=D2:INDEX(D:D,COUNTA(D:D)) * F2#
```

#### C. Asignación de licitación — Acumulación BOQ a ensamblaje (`05_Tender_Mapping`)
```excel
/* Retrieve Active Client BOQ Rows (A2) */
=FILTER('04_Tender_Import'!A2:C10000, '04_Tender_Import'!A2:A10000<>"")

/* Assembly Description & Coverage Flag (E2) */
=XLOOKUP(D2:INDEX(D:D,COUNTA(D:D)), '03_Assembly_Library'!A2:A10000, '03_Assembly_Library'!B2:B10000, "Waiting for Mapping...", 0)

/* Assembly Base Unit Rate via MAP + SUMIFS (F2) */
=MAP(
    D2:INDEX(D:D,COUNTA(D:D)),
    LAMBDA(assembly_id, SUMIFS('03_Assembly_Library'!G2:G10000, '03_Assembly_Library'!A2:A10000, assembly_id))
)

/* Base Cost Total (G2) */
=C2:INDEX(C:C,COUNTA(C:C)) * F2#
```

#### D. Motor de estimación — Precios paramétricos (`06_Estimate_Engine`)
```excel
/* Pull Item & Base Cost (A2) */
=CHOOSECOLS(FILTER('05_Tender_Mapping'!A2:G10000, '05_Tender_Mapping'!A2:A10000<>""), 1, 7)

/* Sequential Overhead, Risk, Margin & Sell Price (C2) */
=LET(
    base_costs,    B2:INDEX(B:B,COUNTA(B:B)),
    overhead_rate, XLOOKUP("Overhead Rate", '01_Settings'!A2:A100, '01_Settings'!B2:B100, 0),
    risk_rate,     XLOOKUP("Risk Rate",     '01_Settings'!A2:A100, '01_Settings'!B2:B100, 0),
    margin_rate,   XLOOKUP("Margin Rate",   '01_Settings'!A2:A100, '01_Settings'!B2:B100, 0),
    overhead_amt,  base_costs * overhead_rate,
    risk_amt,      base_costs * risk_rate,
    sub_for_margin, base_costs + overhead_amt + risk_amt,
    margin_amt,    sub_for_margin * margin_rate,
    total_sell,    sub_for_margin + margin_amt,
    HSTACK(overhead_amt, risk_amt, margin_amt, total_sell)
)

/* Unit Selling Rate (G2) */
=F2# / FILTER('05_Tender_Mapping'!C2:C10000, '05_Tender_Mapping'!A2:A10000<>"")
```

#### E. Exportación a Procore — Reconstrucción automatizada del presupuesto de recursos (`07_Procore_Export!A2`)
```excel
=LET(
    tender_mapped, FILTER('05_Tender_Mapping'!A2:G10000, ('05_Tender_Mapping'!A2:A10000<>"")*('05_Tender_Mapping'!D2:D10000<>"")),
    item_nos,      CHOOSECOLS(tender_mapped, 1),
    qtys,          CHOOSECOLS(tender_mapped, 3),
    assembly_ids,  CHOOSECOLS(tender_mapped, 4),
    REDUCE(
        {"WBS Code","Cost Code","Category","Original Budget"},
        SEQUENCE(ROWS(tender_mapped)),
        LAMBDA(acc, idx,
            LET(
                current_wbs,         INDEX(item_nos, idx),
                current_qty,         INDEX(qtys, idx),
                current_assembly,    INDEX(assembly_ids, idx),
                assembly_components, FILTER('03_Assembly_Library'!C2:G10000, '03_Assembly_Library'!A2:A10000=current_assembly),
                comp_codes,          CHOOSECOLS(assembly_components, 1),
                comp_factors,        CHOOSECOLS(assembly_components, 2),
                comp_rates,          CHOOSECOLS(assembly_components, 4),
                row_budget, MAP(SEQUENCE(ROWS(assembly_components)), LAMBDA(r_idx,
                    LET(
                        code,       INDEX(comp_codes, r_idx),
                        factor,     INDEX(comp_factors, r_idx),
                        rate,       INDEX(comp_rates, r_idx),
                        sub_budget, current_qty * factor * rate,
                        category,   IFS(
                            XLOOKUP(code,'02_Cost_Library'!A2:A10000,'02_Cost_Library'!D2:D10000,0)>0, "M",
                            XLOOKUP(code,'02_Cost_Library'!A2:A10000,'02_Cost_Library'!E2:E10000,0)>0, "L",
                            XLOOKUP(code,'02_Cost_Library'!A2:A10000,'02_Cost_Library'!F2:F10000,0)>0, "E",
                            TRUE, "S"
                        ),
                        HSTACK(current_wbs, code, category, sub_budget)
                    )
                )),
                VSTACK(acc, row_budget)
            )
        )
    )
)
```

### 4. Mejores prácticas, compatibilidad y reglas de higiene de datos

- **Requisito de software:** requiere **Microsoft Excel 365** (o Excel 2021+ con matrices dinámicas, `LET`, `LAMBDA`, `HSTACK`, `VSTACK`).
- **Mantén las tablas de entrada contiguas:** evita dejar filas vacías dentro de tu biblioteca de costes, biblioteca de ensamblajes o tabla de importación del BOQ para que las matrices dinámicas se expandan limpiamente hasta 10,000 filas.
- **Una categoría principal por código de coste:** para una clasificación precisa del presupuesto `M / L / E / S` en `07_Procore_Export`, asigna cada código de coste a una sola columna de recurso principal (material, mano de obra, equipos o subcontratación).
- **Líneas de BOQ con cantidad cero:** revisa las partidas de marcador de posición con cantidad cero antes de la presentación final para evitar tarifas unitarias por división entre cero.
- **Comprobación de importación en Procore:** `07_Procore_Export` genera presupuestos directos de recursos usando el número de partida del BOQ como código WBS predeterminado; confirma que los encabezados de columna y los códigos de coste coinciden con la plantilla de importación de presupuesto de Procore específica de tu empresa antes de subir el archivo.

| Etapa de validación | Comprobación de control clave | Comportamiento de protección integrado |
|---|---|---|
| `02_Cost_Library` | Códigos de coste únicos y tarifas numéricas no negativas | Evita búsquedas duplicadas y tarifas base distorsionadas |
| `03_Assembly_Library` | Referencias de códigos de coste válidas y unidades de uso compatibles | Marca los códigos no válidos de inmediato como `"Unknown Code"` |
| `05_Tender_Mapping` | Cobertura del 100% de BOQ a ensamblaje | Marca las partidas sin precio como `"Waiting for Mapping..."` |
| `06_Estimate_Engine` | Porcentajes de configuración válidos y cantidades positivas | Aísla limpiamente coste directo, gastos generales, riesgo y margen |
| `07_Procore_Export` | Conciliación del presupuesto directo | La suma de las líneas M/L/E/S desglosadas concuerda con el coste directo asignado |

</details>

---

## Sobre Theseus Workshop y las herramientas completas de flujo de trabajo para la construcción

**Theseus Workshop** crea estaciones de trabajo de decisión en Excel ligeras y que priorizan el funcionamiento sin conexión para pequeñas y medianas empresas—ofreciendo a contratistas y directivos el poder analítico del software empresarial **sin suscripciones recurrentes, curvas de aprendizaje pronunciadas ni funciones infladas que nunca usas.**

Cada herramienta de nuestro catálogo recibe mantenimiento activo, se refina continuamente a partir de comentarios reales de usuarios y se diseña en torno a un estándar sencillo: **gasta poco, resuelve un cuello de botella recurrente de alto impacto y afronta cada decisión empresarial con total claridad.**

- 📥 **Consigue este libro insignia:** [**Estación de trabajo Excel para estimación de construcción y valoración de BOQ (compra única · garantía de 30 días)**](https://theseusworkshop.com/l/prkvr?utm_source=github&utm_medium=GitHub%20README)
- 🏪 **Explora el catálogo completo de construcción y negocio:** [**Visita TheseusWorkshop.com**](https://theseusworkshop.com/?utm_source=github&utm_medium=GitHub%20README)

### Otras herramientas listas para usar de nuestra serie de decisiones para la construcción

¿Necesitas cubrir otras etapas del flujo de trabajo de tu proyecto de construcción? Explora nuestras herramientas complementarias:

- 🎁 **[Plantilla Excel de CVR y devengos mensuales de construcción (gratis · $0+ PWYW)](https://github.com/HyVoid/construction-cvr-accruals-excel-template)** — *Empieza aquí gratis:* concilia el valor certificado, los devengos de obra no facturados, el riesgo de modificaciones y las previsiones de beneficio EAC a fin de mes.
- **[Gestión de proyectos de construcción y flujo de caja en Excel](https://github.com/HyVoid/construction-project-management-excel)** — Conecta presupuestos aprobados, órdenes de cambio, facturación de progreso SOV, retenciones y el flujo de caja rodante del proyecto en un solo archivo.
- **[Rastreador de costes de construcción AIA en Excel](https://github.com/HyVoid/aia-construction-cost-tracker-excel)** — Haz seguimiento de la estimación frente a los costes reales durante toda la ejecución con estructuras alineadas con AIA.
- **[Plantilla de BOQ y seguimiento presupuestario residencial](https://github.com/HyVoid/residential-boq-template)** — Valora mediciones de BOQ residenciales y supervisa el gasto real frente a los presupuestos aprobados de construcción de viviendas.
- **[Herramienta de medición de cimentaciones, BBS y coste de BOQ](https://github.com/HyVoid/Foundation-Quantity-Takeoff-BBS-BOQ-Cost-Estimation-Excel-Toolkit)** — Calcula volúmenes de hormigón de cimentación, encofrado, movimiento de tierras, tablas de doblado de barras (Bar Bending Schedules, BBS) y valores de oferta del BOQ directamente a partir de las dimensiones estructurales.
- **[Estimador de costes de túneles BOQ en Excel](https://github.com/HyVoid/tunnel-cost-estimator-boq-excel)** — Estima los costes de excavación de túneles con perforación y voladura, sostenimiento, instalaciones y mano de obra en un BOQ estructurado.
- **[Calculadora de TCO de energía industrial](https://github.com/HyVoid/industrial-energy-tco-calculator)** — Compara fuentes de energía industriales sobre la base de un TCO real del ciclo de vida de la energía útil.
- **[Cálculos de ejes DIN 743](https://github.com/HyVoid/DIN-743-Shaft-Calculations)** — Aplica las normas de cálculo técnico DIN 743 a las decisiones de diseño de ejes mecánicos.

---

## Mantenimiento continuo, soporte y actualizaciones de la comunidad

Esta estación de trabajo de estimación es un producto principal con mantenimiento activo—refinamos continuamente las fórmulas, corregimos errores de casos límite y ampliamos la documentación práctica de flujos de trabajo a partir de los comentarios de los contratistas.

- **Preguntas sobre flujo de trabajo y estimación:** [Pregunta sobre entradas del BOQ, composición de ensamblajes, tarifas de mano de obra o resultados de la oferta](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions)
- **Ideas de funciones y solicitudes de oficios:** [Sugiere un nuevo flujo de estimación, un ensamblaje de oficio o una vista de panel](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas)
- **Informar de un error o caso límite:** [Abrir un informe de error técnico](https://github.com/HyVoid/construction-estimating/issues/new?template=bug-report.yml)
- **Registro de cambios y actualizaciones del producto:** [Seguir las notas de mantenimiento y las mejoras de versión](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/product-updates)

*Recordatorio de privacidad: al publicar preguntas o informes de errores, utiliza cantidades y tarifas anonimizadas—nunca subas BOQ de clientes reales, presupuestos de subcontratistas ni datos confidenciales de licitaciones.*

## Licencia

La documentación, la calculadora web interactiva y el plano abierto de fórmulas de este repositorio están licenciados bajo la **Apache License 2.0**. Consulta el archivo [LICENSE](LICENSE) para más detalles.
