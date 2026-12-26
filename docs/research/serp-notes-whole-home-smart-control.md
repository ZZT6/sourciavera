# SERP Research Notes: Whole-Home & Hospitality Smart Control Systems (B2B OEM)

- **Topic Slug**: `whole-home-smart-control-b2b`
- **Research Date**: 2026-12-26
- **Source Channels**: Web Search Synthesis (EN/ES B2B SERPs)

## 1. High-Ranking Reference URLs
### English B2B SERPs
- https://www.tuya.com/ (OEM white-label app & hospitality cloud framework)
- https://www.smartioleb.com/ (86 box vs. US/EU wall box form factors)
- https://www.reddit.com/r/homeautomation/ (NEC 110.2 / UL listing & shallow box depth pain points)

### Spanish B2B SERPs
- https://www.parrotuncle.com/ (neutral wire requirements & LED flicker)
- https://www.alibaba.com/showroom/smart-touch-panel-86-box.html

## 2. Core Parameters & Technical Architecture Matrix
- **Wall Box Standards (CRITICAL mechanical mismatch)**:
  - **China 86 Box**: **86 mm × 86 mm square**. Dominant on Alibaba/1688 because 90%+ of sleek glass touch scene panels and central gateway screens are molded for it.
  - **US / LatAm 120 Box (Rectangular "Chalupa" / 2×4 in)**: Rectangular (~120 mm × 70 mm, screw spacing 83.3 mm / 3.28 in). Standard in US, Canada, Mexico, and much of Central/South America.
  - **Box Depth**: Smart relays + Wi-Fi/Zigbee radios + power modules are **significantly deeper** than mechanical switches; shallow metal/plastic boxes fail to fit wires safely.
- **Wiring Requirement**: **Neutral wire (Cable Neutro)** is strongly recommended. "No-neutral" cheap switches frequently cause low-wattage LED flicker, ghost glow, or radio dropouts.
- **Protocol Comparison**:
  - **Wi-Fi**: Easy for 2–5 devices; **saturates routers** in full homes or hotels (50–200+ endpoints).
  - **Zigbee / Matter (with Local Hub)**: Stable mesh, low power, keeps working **locally even when internet drops**.
  - **Wired Bus (RS485 / KNX)**: Highest stability for luxury hotels/multi-floor commercial RCU deployments.
- **Cloud vs. Local Server**:
  - **Tuya Cloud OEM**: Zero core app coding, fast launch, wide device ecosystem — but recurring enterprise SaaS/API costs, third-party cloud dependency, and data-residency concerns.
  - **Local Server / On-Premises Edge Gateway**: 100% uptime offline, total data sovereignty, zero per-device cloud fee — requires higher upfront integration/API engineering and local IT upkeep.

## 3. Commercial ROI Mechanics
- **Developers & Real Estate**: Turnkey whole-home smart packages (unified app + voice + wall scene panels) differentiate mid-to-luxury apartments and justify higher unit pricing or faster sell-through.
- **Hotels & Boutique Resorts**: Automated HVAC setback + lighting cut-off when rooms vacate delivers ongoing electricity savings, while intuitive wall scene panels reduce front-desk support calls.
- **Avoiding Rework Losses**: Fixing a single wrong wall-box standard (`86` shipped into a `120` construction site) destroys project ROI via drywall demolition, custom bezel hacks, or abandoned hardware pallets.

## 4. Technical Pain Points & Localization Traps
- **86 vs. 120 physical incompatibility**: Square Chinese panels cannot cover vertical rectangular US/LatAm boxes, and screw holes never align.
- **App friction in hospitality**: Guests **will not download a Chinese consumer app** to turn on bedroom lights. Hotels need physical scene buttons, Spanish/English voice control, or zero-install web/QR/WhatsApp touchpoints.
- **Lack of UL/ETL/NOM certifications**: Non-NRTL-listed mains switches violate NEC 110.2 in North America (failing electrical inspection & voiding insurance) and risk customs seizure under Mexico's NOM rules.
- **Voltage spikes & after-sales wipeout**: A 5% failure rate across 200 rooms caused by unstable LatAm grid voltage turns China warranty shipping into a net loss without local spare units and surge-protected power modules.

## 5. Supply Chain Blind Spots Competitors Miss
- Alibaba sellers rarely highlight the **neutral-wire LED flicker**, **US 120 box depth collision**, or **router saturation limit** before taking a 30% deposit.
- Whole-home solutions are **never made by one single factory**: smart wall panels (Factory A), motorized curtain tracks (Factory B), smart door locks (Factory C), Zigbee gateway (Factory D), and HVAC IR/thermostat bridge (Factory E) must be **pre-paired and unified inside one app/protocol before leaving Guangzhou**.
- On-site Guangzhou test-bench validation (unedited video) should prove **one unified smartphone app controlling all 4–5 categories simultaneously**, plus **manual offline failover** when the Wi-Fi cable is unplugged.
