# SourciaVera 内容编辑与技术 SEO 规范（docs/editorial-policy.md）

**生效日期：** 2026-12-16  
**适用范围：** `sourciavera.com` 全体西语落地页、既有双语资产维护及 90 天执行期间全部新增文档。

---

## 1. 语言与市场战略红线

1. **英文博客全面冻结：**
   - **停止新增任何英文博客文章**（`/blog/*` 不再扩写新文章）。
   - 英文站点仅维护核心高意向商业资产：首页（`/`）、服务页（`/verification-services`、`/live-video-factory-verification`、`/supply-chain-supervision-china`、`/china-sourcing-agent`）、价格与合作模式页（`/engagement-models`）及真实交付案例页（`/case-studies`）。
2. **主攻拉美西语恐惧型落地页：**
   - 市场优先级：**墨西哥（首选） > 哥伦比亚 > 危地马拉 > 巴拿马 > 智利**。
   - 受众锁定：**正准备向 Alibaba / 1688 中国供应商支付 30% 定金或 70% 尾款的高意向 B2B 进口商**，不追个人散单、Dropshipping 或泛流量科普。

---

## 2. 拉美中性西语风格规范（Español Neutro de Latinoamérica）

1. **人称与用词：**
   - 全站商务与核查正文一律使用敬称 **`usted`**（动词变位保持第三人称单数正式商务口吻，贴合拉美 B2B 企业主沟通习惯）。
   - **严禁使用西班牙本土用词**：禁止 `vosotros`、`os`、`vuestro`、`coger`、`ordenador`、`móvil`、`vale` 等伊比利亚表达；统一采用拉美通用商务词（例如 *computadora*, *celular*, *cotización*, *transferencia bancaria*, *factura comercial*, *anticipo*, *saldo*）。
2. **去翻译腔与去 AI 套话：**
   - 严禁出现 *"En el mundo globalizado actual..."*、*"En la era moderna del comercio..."*、*"Sin duda alguna..."* 等空洞开场或总结套话。
   - **首段直接给场景痛点 + 可操作结论**（40–60 词内直入主题），随后立即展开针对性红旗清单、买家免费自查步聚、SourciaVera 核查边界与单一 CTA。
3. **术语客观克制：**
   - 禁止使用 `el mejor`、`líder`、`100% garantizado`、`infalible` 等主观绝对化承诺词。

---

## 3. 平台立场与商业道德边界

1. **绝不贬低 Alibaba / 1688 / 中国制造业整体：**
   - 统一基准口径：Alibaba 和 1688 是全球高效的供应商检索与交易撮合平台；**付定金或尾款前的独立实地/背景核查，是买家保护自身资金的最后一道独立防线**。
2. **买方唯一代表与零回扣承诺：**
   - 每页必须清晰声明：**Equipo en Guangzhou · Solo cobramos al comprador, cero comisiones de fábrica (Zero Supplier Kickbacks)**。
3. **法律与能力边界诚实披露：**
   - **严禁**自称律师事务所或承诺"合同法律审查"、"海关清关代理（不写 nosotros hacemos despacho aduanal）"、"追回骗款保证"。
   - 清楚写明：`$49 Remote Supplier Check` 查企业工商存续（GSXT/SAMR）、经营范围（生产 vs 贸易）、地址与收款主体一致性；**不替代**现场物理验厂（`$449+`），**也不是**公安报案、律师诉讼或跨国追债机构。

---

## 4. 恐惧型落地页防模板化与正文深度规范

1. **篇幅与原创度要求：**
   - 每个西语恐惧型落地页正文不少于 **800–1,200 词（西语词数）**。
   - **严禁换词套同一模板**：10 个落地页必须拥有各自独立的痛点情景切入、专属红旗清单（至少 1 组对比或决策 HTML `<table>`，手机端配 `.table-wrap` 横向滚动）、专属买家免费自查动作与贴合场景的 3–5 条 FAQ。
2. **真实性铁律：**
   - **严禁编造**虚假客户证言、虚构公司名、臆造受骗百分比或统计数据。
   - 若引用真实案例，**仅允许引用仓库已有真实记录**（如 `/es/casos-de-exito` 记载的巴拿马买家 30% 定金失联 1,700 km 山东核查案例、危地马拉折叠房案例、比亚迪海鸥备胎偏距 ET 30 vs 54.1 mm 案例）；无对应案例的页面直接提供硬核实操核查表与边界说明。
   - 使用第三方公开纪实图片或自有实地配图时，`<figcaption>` 与 `alt` 必须用自然西语如实说明画面，不冒充私有验厂现场图。

---

## 5. 单一转化动作与技术 SEO 卫生

1. **单一转化出口：**
   - 本专题所有 10 个落地页仅推单一主力 CTA：**`$49 Remote Supplier Check`**（48 小时书面报告 + **100% acreditable si contrata verificación en sitio**）指向 **`/es#remote-check-form`**，配直连 **WhatsApp (`+86 13688057230`)** 追踪预填链接。
2. **纯西语页的 Canonical 与 Hreflang 规范：**
   - 无英文对应版的纯西语落地页：
     - `<html lang="es">`
     - `<link rel="canonical" href="https://sourciavera.com/es/<slug>">`
     - `<link rel="alternate" hreflang="es" href="https://sourciavera.com/es/<slug>">`
     - `<link rel="alternate" hreflang="x-default" href="https://sourciavera.com/es/<slug>">`
     - **严禁**生成指向不存在英文页面的 `hreflang="en"` 或 "Read in English" 死链。
3. **TDK、结构化数据与移动端要求：**
   - Title ≤ 60 字符；Meta Description 140–155 字符（且 `meta`、`og:description`、`Article.description` 三处完全一致）。
   - FAQPage JSON-LD 中的问题与答案须与正文 `<h2>Preguntas Frecuentes</h2>` 下的 `<h3>`/`<p>` **一字不差**。
   - 移动端（`<768px`）禁止横向溢出，表格包裹在 `.table-wrap` 内，所有 CTA 按钮与表单入口可正常点击。
   - `/docs/` 目录下全部运营文档**严禁进入生产路由与 `sitemap.xml`**。
