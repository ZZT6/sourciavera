# SourciaVera 90 天拉美西语增长执行计划（docs/90-day-plan.md）

**规划周期：** 第 1 天至第 90 天（自 2026-12-16 起）  
**核心战略：** 英文博客冻结，聚焦拉美高意向进口商（墨西哥优先，其次哥伦比亚、危地马拉、巴拿马、智利）付定金/尾款前痛点，以 10 个纯西语恐惧型落地页承接自然搜索与精准转介绍，单一转化 CTA 统一指向 **`$49 Remote Supplier Check`（48 小时书面报告，100 % 可抵扣现场验厂） + WhatsApp 直连**。  
**严格纪律：** 本文档中的外发与 Google Ads 方案均为**待命文档包**；严禁自动发外链、自动群发或自动上生产广告/代码。

---

## 第一阶段｜第 1–30 天（第 1–4 周）：博客审计清理与核心落地页上线

### 第 1 周：战略对齐与审计批复
- **任务 1.1**：站长复核 [`docs/blog-audit.md`](./blog-audit.md) 中的四类清单（243 篇在库博客：保留并优化 114 篇、合并到西语落地页 25 篇、建议 noindex 67 篇、建议删除 37 篇）。
- **任务 1.2**：确定高优先级立即处理的 12 篇非 B2B 零售/Dropshipping/FBA 博客、25 篇与 P1–P10 冲突的西语老文 301 并入方案。
- **任务 1.3**：确认全站现有定价页与 `/es#remote-check-form` 的 CTA 承接口径是否需要微调（不改动既有 `$199` / `$449` 服务条款前提下统一衔接）。

### 第 2 周：上线第 1 批（P1–P5）并提交 IndexNow
- **交付物（本轮已本地生成待审）**：
  1. `/es/verificar-proveedor-alibaba-antes-pagar-anticipo`
  2. `/es/proveedor-china-cambio-cuenta-bancaria-que-hacer`
  3. `/es/pague-anticipo-proveedor-alibaba-no-responde`
  4. `/es/como-saber-proveedor-china-es-fabrica-o-trading-company`
  5. `/es/cuenta-bancaria-no-coincide-nombre-empresa-china`
- **技术动作**：跑通 `validate.py`、`seo_audit.py`、`deadlinks.py`、`site_audit.py` 移动端 `<768px` 检查；经站长批准推送部署后，立即提交上述 5 个 URL 至 IndexNow 并在 GSC 手动请求编入索引。

### 第 3 周：Google Search Console 监测表配置与旧文内链补齐
- **GSC 专项筛选视图配置**：
  - 按国家过滤：`MEX`, `COL`, `GTM`, `PAN`, `CHL`
  - 按路径前缀过滤：`/es/`（重点观察新落地页与核心转化页）
  - 重点监测词组：`verificar proveedor alibaba`, `cambio cuenta bancaria china`, `proveedor chino no responde`, `fabrica o trading company china`, `cuenta hong kong proveedor china`
- **漏斗归因对齐**：确认 WhatsApp 预填文案（带具体页面意图标识）与 `/es?utm_source=lp_es&utm_campaign=...#remote-check-form` UTM 参数在 GA4 与 `docs/metrics-template.md` 中可逐页追踪。

### 第 4 周：第 1 月复盘与老页合并批复实施
- 依据 GSC 过去 28 天数据，若待合并的 25 篇老博客无独立高转化排名，经站长确认后分批执行单跳 301 重定向至 P1–P10；同步观察已获批 `noindex` 页面对整站抓取预算的释放情况。

---

## 第二阶段｜第 31–60 天（第 5–8 周）：后 5 页上线、短视频脚本与墨/拉美渠道合作

### 第 5 周：第 2 批（P6–P10）上线与 10 页交叉内链闭环
- **后 5 页主题、Slug 与长尾词规划（本轮已提前完成本地生成，随站长确认一并安排部署）：**
  - **P6**: `/es/gold-supplier-verified-supplier-alibaba-que-verifican` (`gold supplier vs verified supplier alibaba`)
  - **P7**: `/es/muestra-buena-produccion-en-masa-diferente-como-evitarlo` (`muestra buena produccion en masa diferente china`)
  - **P8**: `/es/certificados-falsos-proveedores-chinos-como-comprobarlos` (`certificados falsos proveedores chinos`)
  - **P9**: `/es/inspeccion-fabrica-guangzhou-espanol-que-incluye-cuanto-cuesta` (`inspeccion de fabrica en guangzhou en espanol`)
  - **P10**: `/es/que-revisar-antes-pagar-saldo-proveedor-chino` (`que revisar antes de pagar el saldo proveedor chino`)
- 补全 10 页双向内链网络及 `/es/verificacion-fabricas` 聚合入口，确认 0 孤岛页面。

### 第 6–8 周：高频实操内容分发包（人工审核发布，禁止自动发帖）

#### A. 每周 3 条创始人出镜 / 一镜到底西语字幕短视频脚本（首批 3 套模板）
> **拍摄铁律**：自然光或车间日光灯，不美颜、不配夸张特效，画面尽量带实景细节（屏幕 GSXT 查验动作、广州/周边厂房标识、集装箱封条），全程西语配音或中文原声+拉美中性西语大字幕（`usted`）。

1. **脚本 1（周二｜防坑痛点 · 45 秒）："El truco de la licencia comercial y la oficina en Shenzhen"**
   - **Hook（0–5 秒）**：*“¿Su proveedor de Alibaba dice tener 200 operarios, pero su dirección en la factura dice ‘Piso 18, Torre Comercial’? Mire qué revisar en 1 minuto antes de enviar el 30 %.”*
   - **中段演示（6–35 秒）**：镜头对准中国营业执照上的 `18位信用代码 (USCC)` 与 `经营范围`，对比汉字 `生产/制造 (fabricación)` vs `销售/贸易 (comercialización)`。说明 oficina comercial en rascacielos vs parque industrial en las afueras.
   - **结尾 CTA（36–45 秒）**：*“Alibaba es excelente para encontrar candidatos, pero antes de transferir su anticipo, verifíquelo por fuera. En Guangzhou revisamos GSXT y cuenta bancaria en 48 horas por $49 USD, 100 % acreditables a visita en planta.”*
2. **脚本 2（周四｜资金警报 · 40 秒）："Cambiaron la cuenta bancaria antes de su saldo del 70 %"**
   - **Hook（0–5 秒）**：*“Si su fábrica china le mandó un PDF hoy diciendo que cambiaron su cuenta bancaria por ‘auditoría fiscal’, congele ese giro hoy mismo.”*
   - **中段演示（6–30 秒）**：拆解 3 个立刻自查动作——1) 不直接回复该邮件；2) 进 Alibaba 站内聊天框核对；3) 拨打之前存好的历史电话开视频核对执照与财务部。
   - **结尾 CTA（31–40 秒）**：*“Desde Guangzhou llamamos directo al teléfono oficial registrado en China y cotejamos el nuevo beneficiario en 48 horas por $49 USD. No trabajamos con comisiones de fábricas.”*
3. **脚本 3（周六｜实地透明 · 50 秒）："Qué significan realmente Gold y Verified Supplier"**
   - **Hook（0–5 秒）**：*“¿La medalla Verified Supplier en Alibaba ya garantiza que su contenedor saldrá bien? La respuesta corta es no, y le explico por qué sin rodeos.”*
   - **中段演示（6–40 秒）**：客观解释 Alibaba 是高效找厂平台，Gold Supplier 验基础存在，Verified Supplier 是一次性历史评估（点出 PDF 第 2 页经常写着 `Trading Company`），且不监管您今天这批货的原料厚度与 saldo 70 % 装柜。
   - **结尾 CTA（41–50 秒）**：*“Use la plataforma para filtrar y use verificación independiente antes de pagar. Revisión remota en español en 48 h por $49 USD.”*

#### B. Reddit / Facebook 进口商群组 / Quora "先给清单、不硬广" 回答模板（2 套）
> **规则**：正文 100 % 解决对方具体问题（给免费可自查步骤），仅在文末用一句中性背景说明自己是驻广州且只收买方费用的独立核查团队，绝不硬塞促销链接破坏社群信任。

- **模板 1（回答“Proveedor en China cambió la cuenta bancaria / cuenta en Hong Kong”）**：
  > *No envíe la transferencia todavía, aunque le digan que perderá el turno en línea. Dos escenarios distintos:*
  > *1) Si ya tenía una cuenta aprobada y acaban de cambiarla por correo por supuesta ‘revisión fiscal’: es patrón clásico de intercepción BEC. No responda al mismo hilo de email; exija confirmación dentro del chat oficial del pedido y haga videollamada a un teléfono histórico previo.*
  > *2) Si desde la primera proforma aparece una cuenta en Hong Kong mientras la fábrica está en Guangdong: muchas pymes chinas usan filial en HK o agente exportador para cobrar USD, pero debe exigir carta autorizada con el sello rojo oficial de la fábrica y confirmar con su agente aduanal cómo cuadra con su factura comercial (en México, especialmente por temas de MVE).*
  > *(Nota transparente: trabajo en verificación independiente de proveedores desde Guangzhou exclusivamente para compradores en Latinoamérica —sin comisiones de fábricas—. Si necesita validar en China el registro GSXT del nuevo beneficiario en 48 h antes de transferir, me puede escribir por privado y le paso la lista completa de verificación).*
- **模板 2（回答“Cómo sé si es fábrica real o trading company en Alibaba”）**：
  > *La etiqueta del perfil en inglés no es suficiente prueba. Tres cosas que usted puede revisar gratis hoy mismo:*
  > *1. Pida foto completa de la Business License (营业执照) con los 18 dígitos del código USCC y traduzca literalmente la línea ‘Scope of Business (经营范围)’: si dice 生产/制造 (producción/manufactura) tiene permiso fabril; si solo dice 销售/进出口 (ventas/importación-exportación) es comercializadora.*
  > *2. Copie la dirección en caracteres chinos: ‘大厦/室’ suele ser piso de oficinas; ‘工业园/厂房’ suele ser nave en parque industrial.*
  > *3. Pida videollamada continua desde el portón exterior hasta el almacén de materia prima sin cortes.*
  > *(Si requiere cotejo directo en el portal oficial chino GSXT sin depender de traducciones del vendedor, nuestro equipo en Guangzhou lo revisa en español para importadores de México y LatAm).*

#### C. 10 套针对墨西哥报关行 / 货代 / 进口顾问的转介绍合作西语模板
> **合作定位**：SourciaVera 不做报关清关、不抢货代海运/空运利润；我们在广州源头帮他们提前把关（核实开票主体一致、装箱数与 MVE/NOM 标签无误），**帮合作伙伴减少清关滞港与客户扯皮纠纷**。

1. **邮件 1｜致墨西哥持牌报关行（Agente Aduanal）— 防 MVE / 发票主体不一致卡关**
   - **Asunto:** *Evite discrepancias de MVE y proveedores fantasma en sus despachos desde China (alianza cero conflicto)*
   - **Texto:** *Estimado/a [Nombre], mucho gusto. Le saluda [Tu nombre] de SourciaVera en Guangzhou, China. No somos forwarder ni competimos con despacho aduanal en México. Apoyamos en español a importadores mexicanos validando en China antes del anticipo que el fabricante exista en GSXT y que quien factura coincida con quien embarca y recibe el pago —reduciendo retrabajos de MVE y etiquetas NOM-050/024 antes de salir del puerto chino. Cuando algún cliente suyo tenga dudas sobre un proveedor nuevo de Alibaba, podemos atenderlo con una revisión previa desde $49 USD (48 h). ¿Le comparto nuestro esquema breve de colaboración para sus clientes?*
2. **WhatsApp 2｜致拉美货代（Freight Forwarder 门到门或 FCL/LCL）— 降低装柜前突发退单风险**
   - *Hola [Nombre], le escribo desde Guangzhou (SourciaVera). Varios forwarders nos derivan clientes primerizos que están por mandar 30 % de anticipo en Alibaba y todavía dudan si la planta es real o si el pedido llegará completo al puerto de consolidación. Nosotros verificamos al proveedor en chino en 48 h desde $49 USD (cero comisiones de fábrica, y no tocamos su flete ni su aduana). Si en algún embarque necesita que confirmemos planta o conteo antes de reservar espacio, estoy a la orden.*
3. **邮件 3｜致独立外贸/商业进口顾问（Consultor de Comercio Exterior）— 补充中国源头核查环节**
   - **Asunto:** *Respaldo presencial en Guangzhou en español para sus clientes que importan de China*
   - **Texto:** *Hola [Nombre], vimos su contenido ayudando a empresas en [México/Colombia/Chile] a estructurar importaciones desde Asia. En SourciaVera operamos desde Guangzhou exclusivamente del lado del comprador (cero comisiones de fábricas). Ofrecemos desde un filtro documental GSXT y bancario de $49 USD en 48 h hasta verificación presencial desde $449 y muestreo preembarque antes del 70 % de saldo. Si sus asesorados necesitan ojos locales en idioma español antes de transferir, podemos trabajar bajo referencia directa respetando al 100 % su relación comercial con el cliente.*
4. **WhatsApp 4｜针对刚遭遇过客户货物不符/少货的货代跟进话术**
   - *Buenas tardes [Nombre]. Cuando un cliente le reserva FCL o LCL pero la fábrica en Guangdong retrasa la carga o entrega cajas incompletas, todo el problema cae sobre su operación logística. Nuestro equipo en Guangzhou puede actuar como filtro previo antes de su reserva ($49 revisión documental GSXT/cuenta o inspección antes del saldo). Le dejo nuestro perfil en español por si en el siguiente cliente nuevo le sirve blindar la compra antes de zarpar: [URL P9 / P10 en caso aplicable].*
5. **邮件 5｜致墨西哥清关行/Comercializadora（重点面向无 Padrón 首购客户）**
   - **Asunto:** *Reduzca rechazos de primera importación con comercializadora en embarques de China*
   - **Texto:** *Estimado equipo de [Empresa], cuando un importador primerizo usa comercializadora con padrón en México, cualquier error del proveedor chino en certificados de origen, facturas con razones sociales cruzadas (cuentas en Hong Kong sin respaldo) o falta de etiquetado bloquea la liberación. Desde Guangzhou verificamos en chino la legitimidad de la fábrica y la coherencia documental en 48 h ($49 USD acreditables a visita física). Quedo atento si desean coordinar una llamada corta esta semana.*
6. **WhatsApp 6｜致哥伦比亚 / 巴拿马 / 危地马拉货代（中美洲拼箱与整柜线）**
   - *Hola [Nombre], gusto en saludarle desde Guangzhou. Trabajamos en español ayudando a importadores de [Colombia/Panamá/Guatemala] a comprobar si sus contactos de Alibaba son fábricas reales o intermediarios antes de girar divisas, y revisamos mercancía antes del pago del 70 % final. No movemos carga ni competimos con su tarifa marítima: solo protegemos la compra para que su cliente llegue sin problemas a puerto.*
7. **邮件 7｜针对专做工业机械/汽配清关的代理行**
   - **Asunto:** *Verificación previa de especificaciones (60 Hz, tolerancias y certificados) en origen China*
   - **Texto:** *Estimado/a [Nombre], en maquinaria industrial y refacciones automotrices desde China los errores de voltaje (50 Hz vs. 60 Hz), certificados prestados o diferencias frente a muestra generan mercancía detenida en destino. Nuestro equipo en Guangzhou valida por $49 USD los antecedentes reales del fabricante y ofrece inspección física en español con video continuo sin editar antes del embarque. Si alguno de sus clientes está cerrando orden técnica en China, con gusto le damos prioridad.*
8. **WhatsApp 8｜已有一次合作品质良好的后续月度提醒（给合作报关行/货代）**
   - *Hola [Nombre], excelente inicio de mes. Le recuerdo que si algún cliente suyo recibe estos días cambio de cuenta bancaria de su proveedor chino o cotización nueva de Alibaba que le genere duda, en Guangzhou sacamos el reporte GSXT y bancario en español en 48 horas por $49 USD para que no corran riesgos antes de girar el anticipo.*
9. **邮件 9｜致墨西哥工业园区/商会或跨境采购社群组织者**
   - **Asunto:** *Recurso práctico en español sobre prevención de fraudes en pagos y fábricas en China*
   - **Texto:** *Estimado/a [Nombre], le comparto sin compromiso una guía práctica en español neutro que preparamos desde nuestra base en Guangzhou para importadores mexicanos que compran maquinaria o insumos en Alibaba: cómo validar el registro oficial GSXT, qué hacer ante un cambio repentino de cuenta bancaria y qué exigir antes del saldo del 70 %. Si considera útil compartirla en su boletín de socios, quedamos a su disposición para responder dudas técnicas sin costo inicial.*
10. **WhatsApp 10｜跟进未回复的潜在渠道伙伴（7 天后轻量触达）**
    - *Hola [Nombre], retomo brevemente mi mensaje anterior desde Guangzhou. Solo para dejarle el dato a la mano: si alguno de sus clientes en [País] necesita validar rápido si un proveedor en China es fábrica real antes de transferir anticipo ($49 USD / 48 h, sin comisiones de fábrica), aquí me tiene directo por WhatsApp para apoyarlo sin interferir en su servicio de logística o aduana.*

---

## 第三阶段｜第 61–90 天（第 9–13 周）：小预算 Google Ads 测试文档包、评价体系与 GSC 冲榜

### 第 9–10 周：Google Ads 小预算测试文档包（仅作方案文档，严禁自动投放）
- **测试前提**：日预算仅 **`$10–$20 USD/天`**，投放地区限定 **México / Colombia / Chile / Guatemala / Panamá**（纯西语界面用户），仅跑**精确匹配 `[ ]` 与词组匹配 `" "`** 高意图词，严禁开启广泛匹配（Broad Match）。
- **核心 KPI 与止损红线**：不考核点击率高低或总曝光，**唯一考核标准**：
  - **WhatsApp 有效咨询成本（CPA-WA）**：目标 ≤ `$12–$18 USD`
  - **`$49` Revisión Remota 成交成本（CPA-$49）**：若连续消耗 `$150` 带来 0 WhatsApp 有效对话且无 `$49` 表单提交，立刻暂停对应词组并核查搜索词报告补否定词。

#### Google Ads 关键词 → 落地页精准映射表

| 目标搜索词（西语精确/词组） | 目标落地页 URL | 核心转化卖点 |
|---|---|---|
| `"verificar proveedor alibaba"` / `[como verificar proveedor de alibaba antes de pagar]` | `/es/verificar-proveedor-alibaba-antes-pagar-anticipo` | Filtro GSXT y cuenta en 48 h por $49 USD desde Guangzhou |
| `"proveedor chino cambio cuenta bancaria"` / `"estafa cambio cuenta bancaria china"` | `/es/proveedor-china-cambio-cuenta-bancaria-que-hacer` | Verificación telefónica en chino fuera del correo por $49 |
| `"pague anticipo alibaba no responde"` / `[proveedor chino dejo de responder]` | `/es/pague-anticipo-proveedor-alibaba-no-responde` | Reporte urgente de existencia activa GSXT y contacto local en 48 h ($49) |
| `"como saber si es fabrica o trading company china"` | `/es/como-saber-proveedor-china-es-fabrica-o-trading-company` | Lectura de objeto social chino y fábrica real por $49 |
| `"cuenta bancaria no coincide empresa china"` / `"pagar cuenta hong kong proveedor chino"` | `/es/cuenta-bancaria-no-coincide-nombre-empresa-china` | Cotejo fábrica continental vs. agente exportador / HK por $49 |
| `"verified supplier alibaba es confiable"` / `"gold supplier vs verified supplier"` | `/es/gold-supplier-verified-supplier-alibaba-que-verifican` | Segunda opinión independiente fuera de plataforma por $49 |
| `"muestra buena produccion diferente china"` | `/es/muestra-buena-produccion-en-masa-diferente-como-evitarlo` | Filtro de fabricante y protocolo antes de correr lote |
| `"certificados falsos proveedores chinos"` / `"verificar certificado sgs ce china"` | `/es/certificados-falsos-proveedores-chinos-como-comprobarlos` | Cotejo titularidad real del certificado en China por $49 |
| `"inspeccion de fabrica en guangzhou en espanol"` | `/es/inspeccion-fabrica-guangzhou-espanol-que-incluye-cuanto-cuesta` | Equipo en Guangzhou en español; empiece con filtro de $49 acreditable |
| `"que revisar antes de pagar saldo proveedor chino"` | `/es/que-revisar-antes-pagar-saldo-proveedor-chino` | Checklist preembarque del 70 % y validación de embarcador |

#### 否定词库（Lista Negativa Obligatoria — 防止预算被零售散客烧掉）
`gratis`, `gratuito`, `descargar gratis`, `aliexpress`, `temu`, `shein`, `wish`, `dropshipping`, `sin inversion`, `comprar 1 pieza`, `compra minima 1`, `mayoreo ropa barata`, `curso importar`, `como vender en mercadolibre`, `amazon fba`, `empleo`, `trabajo`, `que es alibaba`, `rastrear paquete`, `envio dhl precio`

#### 广告文案草稿（RSA Responsivo）
- **Títulos (≤ 30 caracteres c/u):**
  1. `Verifique Fábrica China $49`
  2. `Equipo Propio en Guangzhou`
  3. `Informe en Español en 48 h`
  4. `Antes de Pagar su Anticipo`
  5. `Cero Comisiones de Fábrica`
  6. `Validamos GSXT y Cuenta`
  7. `Acreditable a Visita Física`
- **Descripciones (≤ 90 caracteres c/u):**
  1. `¿Va a transferir anticipo o saldo a China? Compruebe registro GSXT y banco en 48 h.`
  2. `Solo cobramos al comprador. Atención en español desde Guangzhou. Empiece por $49 USD.`
  3. `Alibaba ayuda a buscar; nosotros validamos por fuera antes de enviar dinero. Ver guía.`

### 第 11 周：Trustpilot / Google 商家真实西语评价邀请流程模板
> **真实性红线**：仅向已完成真实服务交付（已收到 48 小时 `$49` 报告、视频验厂录像或现场验厂报告）的真实买家发送，严禁刷评或激励性好评。

- **发送时机**：交付 48 小时报告或现场报告后第 3 天（客户已阅读并确认疑问解答）。
- **WhatsApp / 邮件邀请话术（西语）：**
  > *Hola [Nombre], un gusto saludarle. Solo verifico si le quedó alguna duda adicional sobre el informe de [Nombre de la empresa revisada] que le enviamos el [Fecha].*
  > *Como equipo independiente en Guangzhou que atiende directamente en español a importadores de Latinoamérica, nos ayuda mucho si puede compartir en 1 minuto su experiencia real sobre la claridad y puntualidad del reporte en nuestro perfil de Trustpilot: [Enlace oficial Trustpilot]. ¡Muchas gracias por su confianza!*

### 第 12–13 周：基于 GSC 优化排名第 8–20 位页面的实操检查清单
每月对排名卡在 **第 8 至第 20 位**（第 1 页底部或第 2 页）的西语落地页逐一过一遍下表：
- `[ ]` 在 GSC `Consultas` 中导出该 URL 过去 28 天展示最高但 CTR 偏低的 3–5 个长尾 Query。
- `[ ]` 检查页面 Title（≤ 60 字符）与 Meta Description（140–155 字符）是否自然包含最高展示词及 `$49 / 48 h / Guangzhou`。
- `[ ]` 在首段 `<strong>La respuesta corta:</strong>` 后验证是否直白回答了搜索词对应的核心担忧，不绕弯子。
- `[ ]` 在现有 FAQ 中增补 1 条对应 GSC 真实长尾问句，并同步更新 `FAQPage` JSON-LD（确保一字不差）。
- `[ ]` 从 2–3 篇高权重 `/blog/es/*` 保留老文章中加设精准锚文本内链指向该落地页，打破第 2 页瓶颈。

---

## 长期滚动执行路线图（阶段 A → D · 与 `CLAUDE.md` §3 同步）

> **自动承接规则：** 当站长发出指令 **“按 CLAUDE.md 推进下一步”** 时，直接依据当前时间节点与已完成状态，按以下阶段推进（仍遵守“严禁自动推送/外发”红线）：

- **核心战略不变：** 英文博客保持冻结；所有新增长内容均为自然、克制的拉美中性西语高意向页面（面向墨西哥、哥伦比亚、委内瑞拉、巴拿马、智利、秘鲁等拉美民用基建、冷链与工业买家）；绝不贬低 Alibaba 或中国制造业整体，绝不编造案例、数据或虚假客户评价。
- **阶段 A（已合并 `main` 上线 ✅）：** 10 个纯西语恐惧型落地页（P1–P10）+ 12 篇纯 C 端零售清理 + 20 篇高冲突西语老文单跳 301 + 5 篇保留导流文（已通过 `ping-indexnow` 提交 122 个 URL）。
- **阶段 B（当前执行批次）：**
  1. 4 篇 GSC 现成长尾词微调（`/blog/es/como-importar-autopartes-de-china-a-mexico` + `/es/categorias/autopartes`、PI、Sea Waybill、Trade Assurance，不新增文章页面）。
  2. 新建 4 个高客单西语重工/建房验收页（`/es/categorias/equipos-industriales/excavadoras-china`、`/es/categorias/equipos-industriales/camiones-refrigerados-jac-china`、`/es/categorias/construccion/materiales-construccion-china`、`/es/categorias/equipos-industriales/trituradoras-industriales-china`）。
  3. 深度升级 2 个已有重工页（`/es/categorias/equipos-industriales/incineradores-residuos-medicos-china` + `/es/categorias/equipos-industriales` 总枢纽）。
- **阶段 C（阶段 B 上线满 21 天后执行）：**
  - `[ ]` 结合上线 21 天后的 GSC 实测点击与展示数据，对确认 **0 点击且展示 `< 15`** 的死水英文/边缘老文执行分批 `noindex`（以 [`docs/blog-audit.md`](./blog-audit.md) 待审清单为准，报站长确认后生效）。
  - `[ ]` 从 P1–P10 防坑页和重工/建房验收页中拆出领英纯西语短帖（无外链正文）与 30–60 秒静音字幕实拍脚本包，人工审校后排期分发。
- **阶段 D（每月 1 号长期滚动复盘）：**
  - `[ ]` 按 `docs/metrics-template.md` 复盘过去 28 天 GSC 表现，优先打磨排名第 5–20 位的西语高意向 B2B 长尾词（Title / Primer párrafo / FAQ / 内链灌权）。
  - `[ ]` **每月封顶新增 1–2 个** 由真实大客户询盘或 GSC 明确需求信号验证的高客单西语验收页，严禁为了数量灌水。
