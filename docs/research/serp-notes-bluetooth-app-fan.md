# SERP Research Notes: Custom Bluetooth & App-Controlled Fans (B2B OEM)

- **Topic Slug**: `bluetooth-app-controlled-fan-b2b`
- **Research Date**: 2026-12-26
- **Source Channels**: Web Search Synthesis (EN/ES B2B SERPs)

## 1. High-Ranking Reference URLs
### English B2B SERPs
- https://sankeypcb.com/ (BLE fan dual-path control & power-rail engineering)
- https://www.sourceready.com/ (global voltage & FCC/CE/UL fan sourcing)
- https://nebolafan.com/ (OEM/ODM fan customization tiers & MOQs)

### Spanish B2B SERPs
- https://www.cinoton.com/ (smart DC ceiling fan specs & CCT lighting)
- https://www.made-in-china.com/products-search/hot-china-products/Smart_Ceiling_Fan.html

## 2. Core Parameters & Market Public Reference Price Ranges
- **Manufacturing Cluster**: Guangdong province (Zhongshan, Foshan, Shenzhen).
- **Motor Architecture**: **BLDC / DC motors** are strongly preferred over AC motors for B2B hospitality — quieter operation, 6+ speed control, reversible summer/winter direction, and up to ~70% energy reduction vs. legacy AC motors.
- **Customization Tiers & Typical MOQ (Public Market Reference)**:
  - Light OEM (logo silk-screen on stock casing + custom color box + localized manual): **100–500 units**.
  - Custom colorway & retail packaging: **1,000–2,000 units**.
  - Custom Bluetooth App skin / custom PCBA firmware flashing: **3,000–5,000+ units**.
  - Proprietary housing/blade mold (full industrial design): **5,000–10,000+ units** (plus mold NRE).
- **Electrical & RF Compliance**:
  - Logic rails run 3.3V–5V DC; motor runs 12V/24V DC or 110–240V AC → requires clean isolated buck/step-down converter to avoid voltage-spike pairing drops and MCU reboots.
  - North America / Mexico: **110V–127V / 60Hz**, **FCC / BQB (Bluetooth SIG)** for RF modules, plus **NOM-003-SCFI** (electrical safety) and **NOM-024-SCFI** (packaging/manual/warranty labeling) for Mexico commercial import.

## 3. Commercial ROI Mechanics
- **Hospitality energy & maintenance savings**: DC brushless motors draw significantly less wattage across hundreds of hotel rooms running 8–16 hours/day.
- **Brand differentiation & white-label margin**: Distributors/developers importing unbranded stock models face instant price wars on marketplaces; adding **dual-mode BLE/App + RF remote**, mute "Hotel Mode", and CCT dimmable LED creates higher perceived room value.
- **SKU consolidation**: Dual-voltage power drivers (100–240V AC, 50/60Hz) or USB-C PD (for portable models) prevent dead inventory across regional markets.

## 4. Technical Pain Points & Localization Traps
- **App-only dead end**: Relying strictly on a smartphone app alienates hotel guests and non-tech buyers. **Dual-path control** (BLE/App + physical wall switch/RF handheld remote synced to the same state machine) is essential.
- **Unstable BLE pairing & OS breaks**: Poorly isolated power supplies trigger random disconnects; cheap standalone custom apps break after iOS/Android updates unless ongoing software maintenance is contractually defined.
- **220V/50Hz default trap**: Many Zhongshan/Foshan factories quote their domestic/EU 220V driver by default; switching to **110–127V/60Hz** or **true dual-voltage** must be locked on the PI and verified on sample tear-down.
- **"Beep" noise in hotels**: Default buzzer tones at every speed change wake guests up — B2B buyers must request firmware **mute/Hotel Mode**.
- **Missing RF certification**: Uncertified Bluetooth modules (no BQB/FCC/CE-RED) get held at customs or trigger liability risks.

## 5. Supply Chain Blind Spots Competitors Miss
- Catalog sellers quote attractive unit prices by using **non-certified BLE modules**, thin aluminum windings, or omitting the isolated buck converter that protects the chip during coastal/LatAm grid fluctuations.
- Mixing **shell factory + BLDC motor supplier + PCBA/Tuya/BLE firmware vendor + custom bilingual manual/NOM-024 box printer** requires cross-factory coordination that single factories often pass off to trading middlemen with hidden kickbacks.
- Before paying a deposit or balance, Guangzhou on-site verification must film **unedited live video**: 110V–127V/60Hz test run, decibel/noise check at max speed, rapid BLE reconnect after power cut, and physical RF remote state sync.
