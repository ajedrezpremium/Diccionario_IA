# Mecenazgo / donación estilo Lichess o crowdfunding — análisis (borrador)

> **Estado:** análisis; **nada implementado; nada decidido**. Documento guardado para valorar más adelante.
> **Fecha:** 2 de diciembre de 2026.
> **Pregunta original:** ¿analizar la posibilidad de crear un programa de mecenazgo o donación estilo Lichess, o crowdfunding? Y luego decidir.
> **Contexto del proyecto:** Diccionario IA (Astro + Vercel + Supabase; `src/data/empresa.ts`; `MONETIZACION.md`; `EMBUDO.md`; `PLAN_v2.0.md`). Los datos fiscales de `EMPRESA` son **placeholders** (`B-XXXXXXXX`); no hay pagos integrados; no hay cuentas de usuario; licencia propietaria; `PUBLIC_PLAUSIBLE_DOMAIN` vacío (sin analítica).
>
> **No es asesoramiento jurídico/fiscal.** Todo lo de derecho español es orientativo: verificar con **gestoría** y **asesor legal**.

---

## ⏳ Criterio de reactivación acordado

**Decisión aplazada.** Se revisará este documento **cuando suba el tráfico y haya acumulado +1.000 visitas** (tras activar analítica, p.ej. Plausible con `PUBLIC_PLAUSIBLE_DOMAIN`, ya previsto en `PLAN_v2.0.md` Fase 0, porque hoy no se pueden contar visitas).

Condiciones previas **recomendadas** además del umbral (no bloqueantes, pero hacen la decisión realista):

1. Analítica activa y **costes reales medidos** (Groq/OpenRouter, Vercel, Supabase, dominio, email) → ¿a qué se pediría apoyar?
2. **Datos fiscales completos** (`src/data/empresa.ts`) + **aviso legal** + **privacidad** revisados; forma societaria decidida (empresa comercial vs no lucro / entidad beneficiaria del mecenazgo).
3. Visitas **no son suscriptores**: `MONETIZACION.md` pone **patrocinio comercial a partir de ≥3.000 suscriptores**; **mecenazgo sin contraprestación** puede ser viable antes, pero con ~1.000 visitas hay que medir conversión y no prometer nada. Convertir visitas → email (PDF gratis ya lo hace) → comunidad.
4. Embudo básico en marcha (`MONETIZACION.md`, `PLAN_v2.0.md` Fase 3) para no desviar esfuerzos.

---

## 1. Veredicto corto

**Sí, es técnicamente viable** crear mecenazgo/donación estilo Lichess o crowdfunding. **No hay nada en el stack actual que lo impida** (Astro estático + serverless Vercel, Supabase, Gmail; no hace falta cuentas de usuario). Lichess demuestra que el modelo funciona.

Pero, con los datos visibles hoy, mi opinión honesta es que **como estrategia principal es prematuro**, por cuatro razones verificadas en el repo:

1. **Costes parecen bajos** (inventario §5) — hay poco "dolor de pago" que patrocinar, y **no están medidos**.
2. **Audiencia aún no medida** — sin analítica; `MONETIZACION.md` marca patrocinio solo con **≥3.000 suscriptores**; aquí se aplaza a **+1.000 visitas acumuladas**.
3. **Estrategia de monetización ya decidida y distinta**: glosario gratis → capta email → **servicios** (implantación/formación) + **libro de pago** + **productos digitales** + **membresía**. Mecenazgo sería **complemento**, no sustituto. Hay tensión de mensaje ("todo gratis" vs "productos/servicios de pago") que hay que explicar con honestidad.
4. **Modelo Lichess puro exige piezas que hoy no existen**: no lucro, open source, cuentas, cero productos de pago.

**No he creado ni modificado ningún otro archivo.** Había cambios sin commitear en `scripts/generar-libro-kdp.mjs` y `scripts/generar-portada-kdp.mjs`; intactos.

---

## 2. Lo que se ha podido verificar (y lo que no)

**Verificado leyendo el repo:**

- `README.md`, `MONETIZACION.md`, `EMBUDO.md`, `PLAN_v2.0.md`, `package.json`, `src/data/empresa.ts`, `src/pages/aviso-legal.astro`, `.env.example`.
- Stack: Astro 6 estático + `@astrojs/vercel`; APIs `/api/agente`, `/api/lead`, `/api/leads`, `/api/sugerencias`, `/api/diagnostico`; **Supabase por REST** (`leads`, `sugerencias`, `rate_limits`, **RLS sin acceso público**); **Gmail SMTP**; **Groq/OpenRouter**; **Plausible opcional**; **no hay Stripe/PayPal ni pagos**; **no hay cuentas**; **licencia propietaria** ("no reproducción íntegra ni venta"); **`EMPRESA.nif = 'B-XXXXXXXX'`, domicilio placeholder** ("completa los datos fiscales antes de publicar"); nada de mecenazgo/donación/crowdfunding (solo **patrocinio** comercial ya previsto); `MONETIZACION.md` **"No vendas datos de leads. Nunca."**; PLAN Fase 6 **KDP**; `/api/sugerencias`; `PDF gratis contra email`.
- Libro en `EMBUDO.md` Nivel 2: **Amazon, tapa blanda 19,49 € / ebook 9,99 €, JRedition, autor Roberto Páramos Domínguez**; web no canibaliza libro; guía gratis no canibaliza. 
- Agente limitado: `AI_MAX_TOKENS=700`, `RATE_LIMIT_PER_MIN=12`, `RATE_LIMIT_PER_DAY=120`, modelo por defecto `openai/gpt-oss-120b`, `AI_PROVIDER=groq`, modelos "free" en OpenRouter. 
- Aviso legal: acceso gratuito sin registro; legislación española; mención "Su mención no implica patrocinio"; propiedad intelectual. 
- Actividad: "desarrollo e integración de agentes de inteligencia artificial"; `Chess AI Agency`; `PUBLIC_SITE_URL=https://diccionario.ajedrezpremium.com`. 

**Verificado en vivo (webfetch):**

- **Lichess `lichess.org/patron`:** *"Free chess for everyone, forever! No ads, no subscriptions; but open-source and passion."*; *"We are a non‑profit association because we believe everyone should have access to a free, world-class chess platform."*; donativo único o mensual; **Patron**; *"Are some features reserved to Patrons? No… entirely free, forever, and for everyone. That's a promise."*; beneficio solo **cosmético** (*"bragging rights with cool new Patron wings"*); **lista pública** ("New Patrons", "The celebrated Patrons who make Lichess possible"); **cancelar/cambiar** aportación mensual (Stripe desde la página; PayPal desde tu cuenta o soporte); canales: formulario propio (PayPal/Stripe, amplia lista de monedas) + **bank transfer** + **Benevity** (matching corporativo); *"Please note that only the donation form above will grant the Patron status."*; *"Where does the money go? First of all, powerful servers. Then we pay a full-time developer… See the detailed cost breakdown."*; *"Is Lichess an official non-profit? Yes"* (acta de creación enlazada); *"We are a small team, so your support makes a huge difference!"*; se requiere **iniciar sesión** para donar. 
- **`lichess.org/features`:** columna **"Free account" == "Lichess Patron"** en todo; **"Zero advertisement, no tracking"**; *"All features are free for everybody, forever!"*; `lichess.org/patron` para apoyar. 
- **`lichess.org/costs`:** redirige a hoja de cálculo pública `lichess costs.xlsx` en Google Drive; no se pudo leer contenido, pero el principio es **transparencia total de costes**. 
- **Verkami (`verkami.com`):** crowdfunding creativo en español, recompensas + *presale*, "Start your project". 
- **Ko-fi (`ko-fi.com`):** propinas, membresías, ventas; sin cuota mensual; **comisión 0–5 %**; pago directo a tu Stripe/PayPal; **no custodia fondos**; "tips, memberships, sales"; página `ko-fi.com/...`. 

**No verificado (honestidad):** `websearch` devolvió **HTTP 402**; no se pudo leer **BOE**; no se pudo confirmar disponibilidad/términos vigentes de **Patreon, Buy Me a Coffee, GitHub Sponsors, Open Collective, Goteo, Lanzanos, Ulule**, ni plataformas de pago españolas (**Stripe/PayPal/Bizum/SEPA** disponibilidad concreta); **cifras de coste reales de este proyecto** (no hay facturación conectada); **números fiscales 2026**. **Forma societaria real** (autónomo vs sociedad; NIF placeholder). 

---

## 3. Qué es exactamente el modelo Lichess

Rasgos verificados que hacen funcionar a Lichess:

| Rasgo | En Lichess |
|---|---|
| Producto base | Todo gratis, para siempre; **sin anuncios**; sin paywall |
| Estructura legal | **No lucro** (asociación registrada); fondos cubren costes, no generan beneficio |
| Qué financia la comunidad | **Servidores + salario de desarrollo**; transparencia con **informe de costes público** |
| Tipo de apoyo | **Mecenazgo**: donación única o **mensual recurrente**; importe libre; sin contraprestación obligatoria |
| Beneficio del mecenas | **Solo cosmético/reconocimiento**: insignia/wings, nombre en lista pública, gracias; **no funciones extra**; no influencia editorial |
| Promesa dura | El mecenazgo **no compra ventajas**; contenido idéntico; *"free, forever, for everyone"* |
| Cancelación | Cancelar o cambiar importe fácil y en cualquier momento |
| Canales | Formulario propio (Stripe/PayPal), transferencia bancaria, matching corporativo (Benevity); no todo canal da insignia |
| Cuenta | Hay cuenta y la insignia va en el perfil; para donar hay que iniciar sesión |
| Open source | Código abierto como palanca adicional |

Lichess **no es lo mismo que crowdfunding** (no hay objetivo + fecha límite ni recompensas por nivel) ni **patrocinio** (no hay marca a cambio de visibilidad).

---

## 4. No confundir cuatro cosas distintas

| Modelo | Quién paga | A cambio | En este proyecto hoy |
|---|---|---|---|
| **Mecenazgo / donación** | Persona o empresa que aprecia el proyecto | Nada obligatorio; reconocimiento cosmético; proyecto sigue gratis | No existe; **lo que se analiza** |
| **Crowdfunding** | Comunidad; campaña objetivo + plazo | A menudo **recompensas**; variantes donación/recompensa/préstamo participativo/inversión | No existe; PLAN Fase 6 **KDP** podría fondearse |
| **Patrocinio / sponsorship** | **Empresa** comercial | Visibilidad (logo, categoría, newsletter) | **Ya previsto**: `MONETIZACION.md` Modelo D + PLAN Fase 3; ≥3.000 suscriptores; "mención no implica patrocinio" |
| **Producto/membresía de pago** | Usuario | **Servicio/contenido extra** | Ya planificado: libro pago Amazon; 29–49 €; membresía; servicios A–C; PLAN Stripe |

Mecenazgo no es excluyente con lo previsto, pero **no es lo mismo** que patrocinio ni membresía. Error frecuente: vender "donación" que en realidad es pago por producto, o prometer contrapartidas no garantizables. Lichess lo resuelve: no se vende nada; se pide apoyo. 

---

## 5. Inventario de costes (qué se estaría financiando)

**Órdenes de magnitud, no cifras inventadas.** Antes de dimensionar petición, **medir** (Plausible + facturas proveedores) y publicar **desglose honesto** como `lichess.org/costs`. 

| Coste | Estado en el proyecto |
|---|---|
| **LLM del agente** (Groq/OpenRouter; salida 700; 12/min + 120/día por IP; `openai/gpt-oss-120b`; modelos free) | Variable; **desconocido**; palanca real. Necesita facturación del proveedor. |
| **Hosting** Vercel (estático + serverless) | Probable gratis; verificar comercial/Pro; no medido. |
| **Supabase** (`leads`/`sugerencias`/`rate_limits`) | Probable gratis; no medido. |
| **Email** Gmail app password | Gratis dentro de límites; no es newsletter. |
| **Dominio** | ~€/año; hoy subdominio `diccionario.ajedrezpremium.com`; PLAN propone dominio propio. |
| **Analítica** Plausible | Opcional; añadiría coste; **necesaria para contar +1.000 visitas**. |
| **Pagos** Stripe/PayPal | No integrado; comisión + payouts; Ko-fi no custodia. |
| **Producción** PDF/OG/KDP/ebook | Herramientas locales gratis; libro físico no financiado por donación. |
| **Desarrollo/soporte** | No es coste servidor; Lichess financia salario; aquí tu tiempo/agencia. |

No se pueden dar importes reales; no están en el repo. 

---

## 6. Opciones concretas (para decidir cuando haya +1.000 visitas)

### Opción A — Mecenazgo recurrente estilo Lichess ("Mecenas")
Contenido **siempre gratis, sin anuncios, sin paywall**. `/mecenas`. Donación única + mensual, importe libre. Beneficio **cosmético**: nombre en muro opt-in, insignia "Mecenas", agradecimiento; nada de funciones. Transparencia de costes. Cancelación fácil. **No compite** con libro/servicios. *Pros:* alineado, bajo mantenimiento. *Contras:* pagos + legal; resultado incierto; mezcla con ingresos por servicios. 

### Opción B — Crowdfunding puntual (objetivo + plazo)
Campañas sobre activos reales del roadmap: **2ª oleada 100 términos** (Fase 2), **KDP impresa** (Fase 6; ya hay scripts `libro-kdp`/`portada-kdp`; **ojo:** ya se vende en Amazon), **i18n inglés** (Fase 6), **RAG/agente** (Fase 1), **accesibilidad**, **mantenimiento**. Objetivo €, plazo, rendición de cuentas. Recompensas **no monetarias** simples (créditos, acceso anticipado, ebook, señalar término vía `/api/sugerencias`, ejemplar impreso…). **Plataforma autorizada** (p.ej. Verkami; Goteo/Lanzanos/Ulule verificar) vs propia con Stripe; **Ley 5/2015**. *Contras:* obligación de entregar; reembolsos; riesgo consumo. 

### Opción C — Híbrido (recomendado si se hace)
Mecenazgo voluntario **siempre activo** + crowdfunding puntual + **patrocinio comercial separado** (ya previsto) + **productos/membresía** (ya planificado). Mensaje claro; **mecenas ≠ patrocinador ≠ comprador**. Nada se financia con datos de leads. 

### Opción D — Piloto mínimo sin infraestructura
Enlace **Ko-fi** (verificado; sin cuota, 0–5 %, pago a tu Stripe/PayPal) o **Stripe Payment Link**; `/mecenas` estática; lista manual; **sin promesas**; medir. Sin tocar BD ni webhooks. Legal mínimo igual. 

### Opción E — Clon Lichess completo
No lucro + open source + cuentas + cero productos de pago + patron recurrente + informe de costes + múltiples canales. **Probablemente no necesario**; gran salto estructural y legal. 

### Opción F — No hacer nada ahora
Seguir `MONETIZACION.md`/`PLAN_v2.0.md` (embudo → medir → Stripe producto/membresía → patrocinio ≥3.000 suscriptores). Reabrir mecenazgo con audiencia/costes medidos. **(= este aplazamiento a +1.000 visitas.)** 

---

## 7. Marco legal y fiscal en España (orientativo; verificar con gestor/asesor)

> No es asesoramiento jurídico/fiscal. `MONETIZACION.md` ya exige revisar aviso legal/privacidad y completar datos fiscales. 

### Antes de recibir un euro
1. **Identidad/aviso legal:** `src/data/empresa.ts` (razón social, **NIF real**, domicilio, email), forma societaria, actividad; aviso legal + privacidad; quitar nota de desarrollo. 
2. **Definir qué eres:** **Chess AI Agency** con ánimo de lucro vs **asociación/fundación no lucro** o **entidad beneficiaria del mecenazgo**. Cambia todo lo fiscal. Lichess eligió no lucro **desde el inicio**. 

### Mecenazgo fiscal (donante)
3. **Deducción por donativos (art. 94 LIRPF + Ley 49/2002 + RD 1270/2003).** Reducción fiscal **solo** si receptor es **entidad beneficiaria del mecenazgo** (art. 45 Ley 49/2002; no lucro con interés general, etc.). Números/caps y requisitos (**sin contraprestación**, mínimo…) **2026: confirmar**; no prometer %. 
4. **Donación a empresa comercial NO deducible**; **aportación voluntaria**. 

### Fiscal del receptor
5. **IS / IRPF autónomo.** Aportación sin contraprestación a **empresa** normalmente **tributa como ingreso**; no lucro con mecenazgo tiene reglas propias; no asumir exención. 
6. **IVA.** Donación pura no es contraprestación; **recompensa** (ebook, libro, acceso, servicio) puede generar **IVA**; regímenes no lucro; **art. 20 TRLGIVA** con gestor. 
7. **Facturación/recibo.** Obligaciones contables; recibo/acuse al mecenas; registro; informar. 
8. **Recurrencia mensual.** Distinto de puntual: **domiciliación**, renovación, **cancelación**, comunicaciones; **LSSI** + contrato; consumo; **desistimiento**; impago; no confundir con **membresía pagada**. 

### Crowdfunding (Opción B)
9. **Ley 5/2015 de Financiación del Enclave Financiero Innovador** (España). Modalidades: **donación, recompensa, préstamo participativo, inversión**. **Plataformas EFC** suelen requerir **autorización CNMV**; **transparencia/información**, **fondos separados**, **protección**, **reembolsos**, comunicaciones. **Recompensas** no pueden ser devolver dinero (sería préstamo); condiciones; consumidor; contrato. Plat. autorizada vs propia: obligaciones distintas. *Verificar artículos vigentes; no se pudo leer BOE.* 
10. **Consumo.** LSSI + condiciones generales + defensa del consumidor; información previa; **política de reembolso**; no inducir a error; **no garantizar resultado** si objetivo no alcanzado. 

### RGPD / datos
11. **Datos de mecenas.** Nombre/email/importe/origen; **base legal** (consentimiento listar; ejecución cobrar; obligación fiscal); informar; plazo fiscal; **baja**; no segunda finalidad; **no vender datos de leads**; privacidad actualizada. 
12. **Banca/pagos.** Stripe/PayPal; **KYC**; **SEPA**; **Bizum**; comisiones; custodia (Ko-fi no custodia; Stripe Connect depende); responsabilidad procesador; reembolsos. 

### Confianza/estrategia
13. **Independencia editorial.** Donación **no compra** contenido, influencia, silencio, ranking. **Divulgar financiadores**; separar mecenas/patrocinador/comprador. **No vender datos.** No lucro: fondos cubren costes, no beneficio. 
14. **Transparencia.** Publicar **a dónde va el dinero** (`lichess.org/costs`); rendir cuentas; reportar gastos. 

---

## 8. Qué haría falta técnicamente

**Ya existe:** estático + serverless; Supabase RLS; Gmail; formularios; rate limiting; sin pagos. 

**Mínimo (D):** enlace externo + `/mecenas` + lista manual. 

**Lichess-style (A, cuando proceda):**
- **Pagos:** Stripe **Checkout + Billing** + **Customer Portal**; webhook `/api/mecenas-webhook`; PayPal; transferencia; Benevity; PLAN ya planea Stripe. 
- **BD:** Supabase `mecenas` (id, nombre público, visibilidad, nivel, importe, estado, `stripe_customer_id`, fechas); no guardar tarjetas; RLS; secretos solo servidor; `leads` separada; consentimientos separados. 
- **Muro/insignia:** `/mecenas`; insignia cosmética; **sin cuentas no hay insignia en perfil**; cuentas mínimas (magic link) = proyecto aparte. 
- **Transparencia:** `/costes`. 
- **RGPD + legal.** 
- **B (B):** Verkami/plataforma autorizada vs `/campana` propia + metas + webhooks + reembolsos + condiciones. 
- **No tocar contenido.** 

---

## 9. Riesgos

- **Expectativa vs capacidad** (crowdfunding entrega; mecenazgo compromiso moral; scope creep; equipo pequeño). 
- **Legal/fiscal:** mal etiquetar donación/recompensa/membresía/patrocinio; datos incompletos; sin revisión; reembolsos; recurrencia; consumo. 
- **Mensaje:** "todo gratis" + "productos/servicios de pago" + "donación" debe contarse claro; si no, resta confianza. 
- **Confianza:** pedir dinero sin transparencia/resultados suena asegado; `MONETIZACION.md` advierte prometer lo no medible. 
- **Operativo:** recurrentes (reembolso, impago, cancelación, disputa), cumplimiento, soporte. 
- **Competitivo:** canibalizar libro/membresía en vez de sumar. 

---

## 10. Recomendación (opinión; no decisión; alineada con el aplazamiento)

1. **No implementar nada todavía.** 
2. **Primero:** analítica (Plausible; necesaria para contar **+1.000 visitas acumuladas**), **medir costes**, **completar datos fiscales + revisar legal**, **forma societaria**, **embudo básico**. 
3. **Si al alcanzar +1.000 visitas quieres sondear sin comprometerte:** **Opción D** (Ko-fi/Stripe + `/mecenas`, sin promesas, reversible). 
4. **Si hay tracción:** **Opción C híbrido**; mecenazgo **adicional y voluntario** sin gate; patrocinio y productos/membresía **separados**. 
5. **No clon Lichess completo** salvo que se decida no lucro + open source + cuentas. 
6. **Crowdfunding solo para campañas concretas y realistas**; idealmente **plataforma autorizada**; rendición de cuentas. 

---

## 11. Preguntas para decidir cuando haya +1.000 visitas

1. **Objetivo:** ¿cubrir **costes** vs **proyecto concreto** vs **ingresos**? (2/3 chocan con "sin contraprestación".) 
2. ¿**Sustituto o complemento** de libro/servicios/membresía/patrocinio? 
3. **Estructura legal:** seguir **comercial** o crear **no lucro**? ¿Gestor/asesor consultado? 
4. **Mensaje:** ¿qué se promete y qué **no**? ¿contenido siempre gratis? ¿sin anuncios? 
5. **Beneficios:** ¿solo **reconocimiento** o también recompensas? ¿nunca funciones? 
6. ¿**Recurrente vs puntual**? importes, niveles, **cancelación**? 
7. **Canales:** Stripe/PayPal propio vs Ko-fi vs Patreon vs plataforma española; transferencia; **Benevity**; Bizum. 
8. **Cuentas:** nada / muro opt-in / cuentas mínimas para insignia. 
9. **Transparencia:** ¿publicar costes reales? ¿rendición periódica? 
10. **Crowdfunding:** objetivo, plazo, recompensas, **reembolso**, qué pasa si no se alcanza. 
11. **Legal/RGPD:** datos fiscales, aviso, privacidad, IVA, recibos, condiciones, consumo, fondos separados. 
12. **Licencia:** propietaria o abrir algo (open source) como Lichess. 
13. **Umbrales:** ya acordado **+1.000 visitas acumuladas** (+analítica +costes +legal); ¿patrocinio a ≥3.000 suscriptores como `MONETIZACION.md`? 
14. **Quién:** ejecuta, modera, responde, fiscalidad. 
15. **KPI:** evaluación a 60/90 días (mecenas, €, churn, coste cubierto, efecto en leads sin vender datos). 

---

**Resumen en una línea:** *técnicamente sí; como mecenazgo voluntario sin gate complementa el modelo gratis + servicios; pero hoy es prematuro; se aplaza a +1.000 visitas acumuladas con analítica activa, costes medidos, datos fiscales completos y legal revisado; forma societaria y licencia son decisiones previas; piloto mínimo reversible primero; híbrido si hay tracción; clon Lichess puro no por ahora.*

---

## Referencias (repo y enlaces verificados)

- `MONETIZACION.md` (embudo; Modelos A–E; patrocinio ≥3.000; no vender datos; cumplimiento; 90 días). 
- `EMBUDO.md` (3 niveles; PDF gratis; libro Amazon pago 19,49/9,99; KDP/JRedition). 
- `PLAN_v2.0.md` (Fase 0 analítica; Fase 3 Stripe + patrocinio; Fase 6 KDP + i18n + comunidad). 
- `README.md`, `src/data/empresa.ts`, `src/pages/aviso-legal.astro`, `.env.example`, `package.json`. 
- Lichess: `https://lichess.org/patron`, `https://lichess.org/features`, `https://lichess.org/costs`. 
- `https://www.verkami.com`, `https://ko-fi.com`. 
- **No verificado en vivo:** BOE Ley 5/2015; art. 94 LIRPF; Ley 49/2002; RD 1270/2003; TRLGIVA; plataformas (Patreon, Buy Me a Coffee, GitHub Sponsors, Open Collective, Goteo, Lanzanos, Ulule); Stripe/PayPal/Bizum/SEPA/Benevity términos 2026. Consultar fuentes oficiales y gestor/asesor. 
