# SourciaVera 第一轮信任体系与转化优化执行报告（2026-12-19）

> 分支：`fix/trust-p0-pricing`（仅本地提交，**未 push、未合并 `main`、未部署**）。
> 对照基线：`docs/audit-buyer-trust.md`（保持未跟踪状态，不进入本次提交）。

## 1. 营业执照图片处理与水印确认

- 源文件：`C:\Users\Administrator\Desktop\内容合计\广州溯微.jpg`（原始扫描件横置 90°）。
- 处理操作：逆时针旋转 90° 扶正后，等比缩放并叠加浅色半透明斜向防盗水印 `FOR SOURCIAVERA.COM PUBLIC VERIFICATION ONLY`（RGBA `(120,120,120,46)`，30° 旋转平铺），保留全部汉字、公章、二维码、信用代码 `91440106MAKQ9YUN8Q` 清晰可读。
- 输出文件：
  - `images/sourciavera-business-license-guangzhou.jpg`（1600×1161，高清大图，点击缩略图新标签打开）
  - `images/sourciavera-business-license-guangzhou.webp`（1600×1161）
  - `images/sourciavera-business-license-guangzhou-thumb.webp`（480×348，用于 EN/ES 关于页缩略图）

## 2. 三项统一口径落地清单

### 2.1 中国注册主体公开展示 & 清除旧品牌名
- 法定主体：`广州溯微科技有限公司`（`Guangzhou Suwei Technology Co., Ltd.`，运营品牌：`SourciaVera`）
- 统一社会信用代码（USCC）：`91440106MAKQ9YUN8Q`
- 法定代表人：`张鹏（Zhang Peng / Miguel López）`
- 成立日期：`2026-10-16`（同时说明品牌自 2025 年开始运营、法人实体于 2026-10-16 正式注册，消除时间矛盾）
- 注册地址：`广州市天河区大观南路12号四层3401房自编F005`（`Room 3401-F005, 4F, No. 12 Daguan South Road, Tianhe District, Guangzhou, China`）
- 登记机关：`广州市天河区市场监督管理局`
- 展示位置：
  - `about.html` & `es/about.html`：新增 **Verify Us First on GSXT / Verifíquenos primero en GSXT** 卡片（含水印执照缩略图、一键复制 USCC、`http://www.gsxt.gov.cn` 三步核验指引、将 `three verticals / tres verticales` 更新为 6 大品类、补齐非律所/非保险/非追债边界说明）。
  - 全站 309 个 HTML 页脚（EN 154、ES 149、4 个新建重工/建房页、`links.html`、`es/enlaces.html`）：统一写入 `Guangzhou Suwei Technology Co., Ltd. (广州溯微科技有限公司) · USCC: 91440106MAKQ9YUN8Q`（`misses=0`）。
  - `terms.html`、`es/terms.html`、`privacy.html`、`es/privacy.html`：补齐运营主体/数据控制者、USCC、注册地址；彻底替换旧品牌名 `Negotiation & Procurement` / `Negociación y Compra`；条款页更新日期为 `December 2026` / `diciembre de 2026`。
  - `scripts/org-schema.json` + `scripts/sync-org-schema.mjs`：同步 `legalName`、`taxID`、`streetAddress`、`foundingDate: "2026-10-16"` 及最新 8 项 `serviceType` 至全站 22 个含 `Organization` JSON-LD 的页面。

### 2.2 全站统一价目表与 EN/ES 对齐
统一口径：`$49` Remote Supplier Check / `$199` Sample Consolidation & Video Comparison / `$120/h` Live Video / `$399/person-day` PSI / `$449+` On-site Factory Verification & FAT / `$499/person-day` Full Factory Quality Audit / Written Project-Based Quotes（保留原有 `10-percent` 博客 URL 不动）。
- 5 个重工/建房页（`excavadoras-china`、`camiones-refrigerados-jac-china`、`trituradoras-industriales-china`、`materiales-construccion-china`、`equipos-industriales/index.html`）：修正 `$449+` 误标 `Auditoría` 问题，统一区分 `$449+`（Verificación presencial y FAT）与 `$499/día-hombre`（Auditoría completa de fábrica）。
- `categories/auto-parts/index.html`：FAQ 与 JSON-LD `FAQPage` / `OfferCatalog` 补齐 `$49` 起步与 `$199` 样品整合。
- `small-batch.html`：补齐 4 条英文 FAQ 与合法 `FAQPage` JSON-LD（对齐西语版）。
- `es/lotes-pequenos.html`：修复 L537 英文 `/privacy`、`/terms` 断链为 `/es/privacy`、`/es/terms`。
- 验厂总页（EN/ES）、5 个国家页（Mexico / Guatemala / Colombia / Chile / Panama，EN/ES）与墨西哥西语表单下拉菜单：补齐 `$49`、`$199`、`$120/h` 档位；墨西哥西语对比表新增 `$199` 行。
- `china-sourcing-process`、`supply-chain-supervision-china`、`live-video-factory-verification`、`case-studies`（EN/ES）：补齐 `$49` / `$199` 口径。
- `terms.html` & `es/terms.html`：第 1、3 节完整覆盖全部 6 档固定收费与项目制报价的退款/取消规则（含“工厂拒绝进厂视为高风险红旗、已出车不退费”）及非律所/非保险/非追债/非检测实验室/非报关行边界声明。
- 墨西哥国家页（EN L285 / ES L501）：清理指向已隐藏首页评价区的 Jorge Garza 失效表述，改为真实流程说明并链向有现场视频的 BYD 海鸥案例。

### 2.3 转化止血与 Formspree 全站加固
- Critical #1：`es/index.html` `#remote-check-success` 提交成功后渲染完整西语确认卡片（含 24h 付款链接 / 48h 报告说明 + 一键跳转 WhatsApp 发送营业执照/PI 按钮）。EN 首页同步升级同等卡片。
- Critical #2：`es/index.html`（主按钮 & 手机底部 `.mtb-cta`）与 `index.html`（主按钮 & `.mtb-cta`）全部精准指向 `#remote-check-form`。
- High #3：移除 EN/ES `#remote-check-form` 的 `<input type="file">` 与 `enctype="multipart/form-data"`，改为选填 `docs_link`（URL）字段并提示提交后通过 WhatsApp 发营业执照/PI；全站 11 个 Formspree 表单统一补入 `_gotcha` 蜜罐、邮箱/WhatsApp 格式 `pattern` 校验、`reportValidity()` 与保留已填内容的双语错误提示。
- High #4：`scripts/js-src/sv-contact.js` / `js/sv-contact.js` 及危地马拉 EN/ES 内联脚本移除提交成功 2.5 秒后强制跳转博客逻辑，改为留页显示确认提示与 WhatsApp 快捷入口。

## 3. 校验与测试结果（未发送真实 Formspree 测试单）

| 校验项 | 命令 / 工具 | 结果 |
|---|---|---|
| Organization Schema | `node scripts/sync-org-schema.mjs --check` | `22 pages carry the Organization block, 0 differ` |
| 死链与跳转检查 | `python seo工具/deadlinks.py` | `309 HTML \| 29,370 links \| dead=0 \| redirect=0 \| trailing_slash=0` |
| SEO 全面体检 | `python seo工具/seo_audit.py` | `307 sitemap URLs \| parsed=307 \| problems=0` |
| 双语 FAQ 一致性 | `python seo工具/faq_parity.py` | `parity problems: 0` |
| 博客回归校验 | `python seo工具/run_validate_all.py --rev origin/main` | `211 articles \| NEW problems: 0` |
| 核心页 JSON-LD | `check_jsonld_clean.py`（37 页 / 84 块） | `errors=0` |
| 静态表单审计 | `verify_round1_pw.py` | `type=file hits=0 \| Formspree forms=11 \| _gotcha=11` |
| 旧品牌名 & Garza 清理 | `check_jsonld_clean.py` | 全部清空（`[]` / `False`） |
| Playwright 桌面 + 移动实测 | `1280×800` & `390×844`（拦截 mock `200`/`500`） | **`38/38 PASSED, 0 FAILED`** |

> `playwright` 实测覆盖：EN/ES 首页 `$49` 按钮与底部栏跳转 `#remote-check-form`、ES/EN `$49` 表单无文件框且有 `docs_link`、mock `500` 报错保留已填数据、mock `200` 展示完整确认卡与 WhatsApp 按钮、`#contact-form` 提交 3.2 秒后留页无跳博客、`about` / `es/about` 水印执照图正常加载且显示 USCC、全部抽查页桌面与移动端零横向溢出。

## 4. `lastmod-ignore` 提交拆分说明

为避免纯页脚主体信息更新刷新全站 268 篇历史老文的 `lastmod`：
- **Commit 1（Plumbing，登记至 `scripts/lastmod-ignore.txt`）**：仅包含 268 个未做内容改动的历史页面（页脚主体/USCC 与 `org-schema` 自动同步）。
- **Commit 2（Substantive，正常刷新 `lastmod`）**：46 个实质改动核心文件 + 3 张营业执照图 + `scripts/lastmod-ignore.txt` + 本报告。
- **Commit 3**：重新运行 `node scripts/generate-sitemap.mjs` 更新 `sitemap.xml` 并通过 `--check`。

## 5. 待站长确认事项
- 本分支 `fix/trust-p0-pricing` 全部改动均留在本地，等待站长审阅确认后再合并推送 `main` 并触发 Vercel 部署与 IndexNow。
- 后续（第二轮信任增强，本轮未做）：补 `$49` 远程核查样本报告、在现有现场报告中增加 5 级证据来源标签、复核 P6/P10 独立服务边界块。
