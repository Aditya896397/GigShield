# GigShield
GigShield — AI-Powered Parametric Income Insurance for Q-Commerce Delivery Partners

Guidewire DEVTrails 2026 | Phase 1 Submission
Protecting the people who deliver India's groceries — one week at a time.


📌 Table of Contents

Problem Context & Persona
Core Strategy & Solution Overview
Persona-Based Scenarios & Workflow
Parametric Triggers
Weekly Premium Model
Platform Choice: Web App
AI/ML Integration Plan
Fraud Detection Architecture
Tech Stack & Architecture
Development Plan
Exclusions & Compliance
Adversarial Defense & Anti-Spoofing Strategy


1. Problem Context & Persona
Chosen Persona: Q-Commerce Delivery Partners (Zepto / Blinkit / Swiggy Instamart)
Q-Commerce (Quick Commerce) delivery partners operate under extreme time pressure — promising 10–20 minute deliveries. Unlike food delivery, their routes are hyper-local, their shift density is higher, and they are far more exposed to micro-level environmental disruptions.
Who they are:

Age: 19–35, primarily male
Income: ₹12,000–₹22,000/month (variable, order-based)
Working hours: 6–14 hours/day across 2 shifts
Device: Android smartphone, UPI-enabled
Financial literacy: Low to moderate; no existing insurance
Location: Tier-1 cities — Mumbai, Delhi, Bengaluru, Hyderabad, Chennai, Pune

Why Q-Commerce specifically?

Higher delivery frequency (40–80 orders/day) means disruptions have an outsized income impact compared to food delivery
Dark store dependency: if a zone becomes inaccessible (flood, curfew), the worker has zero fallback
Weather sensitivity is acute — a 2-hour rain burst can wipe an entire shift's earnings
This segment is the least protected and most financially fragile among all gig delivery workers


2. Core Strategy & Solution Overview
GigShield is a parametric income insurance platform built exclusively for Q-Commerce delivery partners. It monitors real-world disruption signals (weather, pollution, civic events) and automatically triggers payouts when a worker's earning capacity is verifiably compromised — no claims, no paperwork, no waiting.
How it differs from traditional insurance:
Traditional InsuranceGigShield (Parametric)File a claim, submit proofTrigger fires automatically7–30 days settlementPayout within 2 hoursComplex documentationZero paperworkMonthly/annual premiumWeekly ₹ premiumAdjuster-based approvalAI + real-time data
Product Principles:

Zero friction — worker enrolls once, coverage is automatic each week
Transparent triggers — worker always knows exactly what events qualify
Income-first — every rupee paid out is a replacement for lost delivery earnings
Weekly cadence — aligned with how gig workers think about money


3. Persona-Based Scenarios & Workflow
Scenario A: Heavy Rainfall in Bengaluru (Environmental)
Context: Ravi, 24, works for Blinkit in Koramangala. A sudden cloudburst hits at 6 PM — the platform suppresses orders, roads flood, and he loses his entire evening shift (typically ₹350–450).
GigShield Flow:

IMD/OpenWeather API detects rainfall > 35mm/hour in Koramangala pin code zone
GigShield's trigger engine activates for all enrolled workers in that zone
System cross-checks Ravi's last GPS ping (confirms he was in the zone, not at home)
Fraud engine validates: no orders completed during disruption window, app was open
Payout of ₹300 (pre-agreed shift-loss payout) hits Ravi's UPI ID within 90 minutes
Ravi receives SMS + app notification: "GigShield payout of ₹300 sent for rainfall disruption (6PM–8PM, Koramangala)"


Scenario B: Severe Air Pollution — Delhi Winter (Environmental)
Context: Mohammed, 28, delivers for Zepto in Dwarka, Delhi. AQI crosses 450 (Severe+) for 3 consecutive days. Zepto reduces active delivery zones; Mohammed can only work 2 hours instead of his usual 8.
GigShield Flow:

CPCB/AQI API monitors Delhi AQI by district hourly
Trigger activates when AQI > 400 for >4 hours in Mohammed's enrolled zone
Partial payout triggered: proportional to estimated lost hours (not full day)
AI model estimates expected earnings for that time window based on his 8-week history
Payout = (expected earnings) − (actual earnings reported by platform API simulation) × 80% coverage ratio


Scenario C: Unplanned Local Curfew / Bandh (Civic Disruption)
Context: Priya, 31, delivers for Swiggy Instamart in Pune. A sudden civic bandh is called — roads blocked, dark stores shut. She loses a full Sunday shift (typically her highest earning day, ₹600+).
GigShield Flow:

GigShield's civic event monitor detects a verified bandh/curfew via news API + government notification feed
Trigger fires for the affected pin codes
Since Priya has Sunday listed as a peak-day in her profile, AI estimates ₹580 expected earnings
Full shift payout of ₹464 (80% of estimated) is initiated
Platform cross-checks: zero orders delivered during the window — payout confirmed


Application Workflow (End-to-End)
[Worker Onboarding]
    ↓
Register → KYC (Aadhaar-lite) → Link Platform ID (Zepto/Blinkit) → Choose Zone → Pay Week 1 Premium
    ↓
[Active Coverage Week]
    ↓
Real-Time Monitoring Engine (Weather + AQI + Civic APIs) runs 24×7
    ↓
Disruption Detected in Zone?
    ├── NO → Week ends, renew premium prompt sent
    └── YES → Trigger Threshold Crossed?
                ├── NO → Continue monitoring
                └── YES → Fraud Validation Layer
                            ↓
                        Worker was in zone? Platform activity consistent?
                            ├── FAIL → Flag for manual review
                            └── PASS → Calculate Payout Amount (AI model)
                                        ↓
                                    UPI Payout Initiated → SMS/App Notification → Claim Logged

4. Parametric Triggers
These are the objective, measurable thresholds that automatically initiate a payout. No manual claim needed.
Environmental Triggers
TriggerParameterThresholdPayout LevelHeavy Rainfallmm/hour (pin-code level)> 35mm/hr for 1+ hourFull shift (up to ₹500)Flood AlertIMD flood warning levelOrange or Red alert in districtFull shiftExtreme HeatTemperature °C> 45°C for 3+ consecutive hours50% shift payoutDense FogVisibility meters< 50m for 2+ hours (morning shift)50% shift payoutSevere PollutionAQI index> 400 (Severe+) for 4+ hoursProportional to lost hoursCyclone / StormWind speed km/h> 60 km/h sustainedFull shift
Civic / Social Triggers
TriggerParameterThresholdPayout LevelBandh / StrikeVerified civic alertState/district-level confirmed bandhFull shiftCurfewGovernment orderSection 144 or equivalent in zoneFull shiftDark Store ClosurePlatform API signalBlinkit/Zepto zone marked unavailableProportional
Trigger Data Sources

Weather: OpenWeatherMap API (free tier) + IMD alert feeds
AQI: CPCB open data API + IQAir API
Civic events: NewsAPI filtered by location keywords + manual government feed monitoring (mock for Phase 1)
Platform availability: Simulated platform API (mock for Phase 1–2, integration in Phase 3+)


5. Weekly Premium Model
Why Weekly?
Gig workers are paid weekly or per-order. They do not budget monthly. A ₹30–80/week premium feels manageable vs. ₹120–320/month which feels like a fixed burden. Weekly also means workers can pause during low-earning weeks (medical leave, travel) without losing a full month's premium.
Premium Calculation Framework
Weekly Premium = Base Rate × Risk Multiplier × Zone Factor × Seasonality Factor

Where:
  Base Rate          = ₹25 (flat minimum for any enrolled worker)
  Risk Multiplier    = 1.0 to 2.5 (AI-computed, based on historical disruption frequency in zone)
  Zone Factor        = 0.8 to 1.4 (based on city tier and specific pin code vulnerability)
  Seasonality Factor = 0.9 to 1.8 (monsoon season = 1.6–1.8x, winter Delhi = 1.4x, summer = 1.1x)
Sample Weekly Premiums
Worker ProfileBaseRisk Mult.ZoneSeasonWeekly PremiumBlinkit, Koramangala, Bengaluru, July₹251.81.21.7₹92Zepto, Dwarka, Delhi, January₹252.01.31.6₹104Blinkit, Baner, Pune, March₹251.21.01.0₹30Instamart, Andheri, Mumbai, June₹251.91.31.8₹111
Coverage / Payout Structure
Coverage TypeMax Weekly PayoutConditionFull shift lossUp to ₹500/shift, max 2 shifts/weekTrigger + fraud check passedPartial shift lossProportional to lost hoursPartial trigger (e.g., AQI)Peak day bonus+20% on declared peak daySunday/Saturday electionMaximum weekly payout₹1,000Hard cap per week
Loss Ratio Target: 65–70%
(₹65–70 paid out per ₹100 collected — standard parametric insurance benchmark)
Premium Payment

Collected every Monday via UPI auto-debit or manual pay
Worker receives coverage Mon 00:00 to Sun 23:59
Missed payment = coverage paused (not cancelled), 3-day grace period


6. Platform Choice: Web App
Rationale:

A Progressive Web App (PWA) works on any Android device without needing Play Store approval
Delivery partners already use browsers for other services
Easier to deploy, iterate, and demo during the 6-week competition timeline
Can be made installable (add to home screen) for a near-native feel
Backend APIs are platform-agnostic — mobile app can be built on the same API layer in future phases

PWA Features planned:

Offline-capable dashboard (shows current coverage status without internet)
Push notifications for payout alerts
Lightweight — targets <2MB initial load for low-end Android devices


7. AI/ML Integration Plan
7.1 Dynamic Premium Calculation (Risk Scoring Model)
Model: Gradient Boosted Trees (XGBoost / LightGBM)
Input Features:

Historical weather disruption events per pin code (last 2 years)
AQI historical data by city/district
Worker's active hours pattern (morning/evening shift preference)
City tier and zone vulnerability index
Month/season encoding
Past claim frequency (if returning worker)

Output: Risk score (0.0–1.0) → mapped to Risk Multiplier (1.0–2.5)
Training Data: Publicly available IMD historical data + CPCB AQI archives + synthetic worker profiles for Phase 1
Phase 1: Rule-based approximation with hardcoded seasonal/zone weights
Phase 2–3: Train actual ML model as data accumulates

7.2 Expected Earnings Estimation Model
Purpose: To calculate how much a worker would have earned during a disruption window (for payout calculation)
Model: Time-series regression (ARIMA or simple linear regression for Phase 1)
Input Features:

Worker's last 8 weeks of daily earnings (simulated from platform API mock)
Day of week (Sunday typically highest)
Time slot (evening = higher than morning for Q-Commerce)
Zone order density (simulated)

Output: Expected earnings for a given shift window (e.g., ₹380 for Tuesday 6–10 PM in Koramangala)

7.3 Claim Anomaly Detection (Fraud AI)
Covered in detail in Section 8 below.

8. Fraud Detection Architecture
Parametric insurance is vulnerable to a specific fraud pattern: a worker enrolling in a high-risk zone just before a predicted disruption, or falsely claiming they were working during an event.
Fraud Vectors We Address:
1. Zone-Hopping Fraud
Worker enrolls in a high-risk zone (e.g., flood-prone area) despite not working there regularly.

Detection: Cross-check GPS history (last 4 weeks) against enrolled zone. If < 60% of pings are in enrolled zone → flag.

2. Inactive-During-Disruption Fraud
Worker was not actually working during the disruption but claims a payout.

Detection: Platform API activity log (mock) — was the worker's app open and accepting orders in the 2 hours before the disruption? If no activity for 3+ hours preceding event → flag.

3. Duplicate Enrollment
Same worker enrolls under multiple accounts (different phone numbers) to multiply payouts.

Detection: Aadhaar hash + bank account deduplication at KYC stage. Device fingerprint check.

4. Collusion / Coordinated Claims
Multiple workers from the same household/device filing identical claims.

Detection: Device ID clustering. If >3 claims originate from same device/IP in one event window → escalate to manual review.

Fraud Scoring Pipeline
Claim Initiated (auto-trigger)
    ↓
Feature Extraction:
  - GPS consistency score (last 4 weeks vs. claim zone)
  - Platform activity score (was app active pre-disruption?)
  - Claim frequency score (how many claims this month?)
  - Device/account age score
    ↓
Fraud Score = weighted sum of above features (0.0–1.0)
    ↓
Score < 0.3  → Auto-approve, initiate payout
Score 0.3–0.6 → Soft flag: payout after 4-hour hold + secondary check
Score > 0.6  → Hard flag: manual review queue, payout held
Phase 1: Rule-based fraud scoring with hardcoded thresholds
Phase 2–3: Train Isolation Forest / Autoencoder anomaly detection model on accumulated claim data

9. Tech Stack & Architecture
Frontend

React.js (PWA-enabled via Vite)
Tailwind CSS for responsive mobile-first UI
React Query for real-time data polling

Backend

Python + FastAPI — core API server (premium calculation, fraud scoring, trigger engine, payout logic)
Node.js + Express — lightweight event listener service for real-time webhook handling from weather/civic APIs

Database

PostgreSQL — worker profiles, enrollment, premium payments, claims log
Redis — caching active zone trigger states, rate limiting fraud checks

AI/ML

scikit-learn / XGBoost — premium risk model, earnings estimation
Pandas + NumPy — feature engineering pipeline
Served via FastAPI ML inference endpoint

External Integrations (Phase 1 = Mock/Free Tier)
ServicePurposePhase 1 ApproachOpenWeatherMap APIReal-time weather + rainfallFree tier (1000 calls/day)CPCB AQI APIAir quality index by cityOpen government APIIMD Alert FeedFlood/cyclone alertsScraped public page (mock)Platform API (Blinkit/Zepto)Worker activity dataFully simulated mockRazorpay / UPIPremium collection + payoutSandbox/test modeNewsAPICivic disruption detectionFree developer tier
System Architecture Diagram
┌─────────────────────────────────────────────────────────────┐
│                        GigShield Platform                    │
│                                                             │
│  ┌──────────┐    ┌──────────────────┐    ┌──────────────┐  │
│  │ React PWA│◄──►│  FastAPI Backend  │◄──►│  PostgreSQL  │  │
│  │(Worker   │    │  (Core Logic)     │    │  + Redis     │  │
│  │Dashboard)│    │                  │    └──────────────┘  │
│  └──────────┘    │ ┌──────────────┐ │                       │
│                  │ │ Trigger      │ │    ┌──────────────┐   │
│  ┌──────────┐    │ │ Engine       │ │◄──►│  ML Models   │   │
│  │ Node.js  │◄──►│ └──────────────┘ │    │ (Risk Score  │   │
│  │ Webhook  │    │ ┌──────────────┐ │    │  Earnings    │   │
│  │ Listener │    │ │ Fraud Engine │ │    │  Estimate)   │   │
│  └──────────┘    │ └──────────────┘ │    └──────────────┘   │
│       ▲          │ ┌──────────────┐ │                       │
│       │          │ │ Payout Engine│ │                       │
│       │          │ └──────────────┘ │                       │
│       │          └──────────────────┘                       │
└───────┼─────────────────────────────────────────────────────┘
        │
┌───────▼──────────────────────────────┐
│         External APIs                │
│  OpenWeatherMap │ CPCB AQI │ NewsAPI │
│  Razorpay Sandbox │ Platform Mock    │
└──────────────────────────────────────┘

10. Development Plan
Phase 1 (Mar 4–20): Ideation & Foundation ✅

 Define persona, scenarios, triggers
 Design weekly premium model
 Plan AI/ML integration strategy
 Define fraud detection architecture
 Finalize tech stack
 Build minimal UI mockup (dashboard + enrollment screen)
 Record 2-minute strategy video

Phase 2 (Mar 21 – Apr 3): Core Build

Worker enrollment + KYC flow (frontend + backend)
Premium calculation API (rule-based v1)
OpenWeatherMap + CPCB API integration (live)
Trigger engine (weather + AQI triggers only)
Mock platform activity API
PostgreSQL schema + migrations

Phase 3 (Apr 4–17): AI & Fraud Layer

ML risk scoring model (trained on synthetic + historical data)
Expected earnings estimation model
Fraud scoring pipeline (rule-based → anomaly detection)
Payout simulation engine (Razorpay sandbox)
Civic disruption trigger (NewsAPI)

Phase 4 (Apr 18 – May 1): Integration & Testing

End-to-end flow testing (enrollment → trigger → fraud check → payout)
Load testing (simulated 1000 workers, concurrent trigger event)
UI polish + PWA optimization
Demo data generation for hackathon presentation


11. Exclusions & Compliance
In strict adherence to the problem statement constraints, GigShield explicitly excludes the following:
Excluded CoverageReasonHealth / Medical expensesOut of scope per problem statementLife insurance / Death benefitsOut of scope per problem statementAccident / injury claimsOut of scope per problem statementVehicle repair / maintenanceOut of scope per problem statementFuel cost reimbursementNot income lossEquipment damageNot income loss
GigShield insures only lost income caused by verified external disruptions. Every payout is directly tied to estimated lost delivery earnings during the disruption window.

12. Adversarial Defense & Anti-Spoofing Strategy

Added in response to the DEVTrails 2026 critical threat advisory (March 19).
A coordinated syndicate of 500 workers successfully exploited GPS-only verification on a competing beta platform via Telegram-coordinated GPS spoofing. GigShield's architecture was stress-tested against this attack vector. This section details our defense.


12.1 The Attack We Are Defending Against
The syndicate's playbook is straightforward:

Identify a verified red-alert weather zone (e.g., IMD flood warning for a pin code)
Use a GPS spoofing app (e.g., Fake GPS Location, Mock Locations on Android) to broadcast a fake location inside that zone
Keep the GigShield app open in the background to simulate "presence"
Collect automated payout while sitting at home

Why simple GPS fails: GPS coordinates are software-reportable on Android. Any app with mock location permissions can broadcast arbitrary coordinates. A system that only checks "is worker's GPS inside the trigger zone?" is trivially defeated.

12.2 The Differentiation — How We Separate Genuine Workers from Spoofers
GigShield uses a Behavioural Coherence Score (BCS) — a composite signal built from 7 independent data streams. GPS coordinates are only one input, and they carry the lowest individual weight. A spoofer can fake GPS; they cannot simultaneously fake all of the following:
Signal Layer 1: Accelerometer & Motion Pattern (Device Sensor)
A delivery partner physically in a disruption zone behaves differently from someone sitting at home.

Genuine stranded worker: low movement variance, occasional micro-movements (shifting in place, walking to shelter), consistent with stationary-outdoors behaviour
Home-based spoofer: near-zero accelerometer variance OR household activity patterns (movement consistent with indoor domestic activity — walking to kitchen, lying down, etc.)
Implementation: We request accelerometer access during active coverage windows. A 15-minute rolling motion signature is computed and compared against a "stranded outdoors" vs. "at rest indoors" classifier trained on labelled sensor data.

Signal Layer 2: Network Signal Topology (Cell Tower + WiFi)
GPS can be spoofed. Cell tower associations cannot be faked from a home device.

Genuine worker in Koramangala flood zone: connected to towers in that area, no known WiFi SSIDs in range
Home spoofer: connected to their home WiFi SSID and/or home-area cell towers — regardless of what GPS reports
Implementation: At claim time, we log the connected WiFi SSID hash and the Cell Tower ID (via Android network APIs). We cross-reference against the worker's enrolled home location network fingerprint (captured at onboarding). A claim where GPS says "flood zone" but WiFi says "home network" is immediately hard-flagged.

Signal Layer 3: Platform Activity Coherence (Q-Commerce App Behaviour)
A worker who was genuinely attempting to work before being disrupted leaves a specific activity trail on the platform.

Genuine worker: was online on the Blinkit/Zepto app, accepted/attempted orders, then went offline as conditions deteriorated
Spoofer: platform app shows no activity or went online specifically when the weather alert fired
Implementation: Via our simulated platform API (and real integration in later phases), we pull the worker's app-online timestamps, order acceptance events, and last delivery attempt. A worker who only appeared online 5 minutes after the IMD alert was issued fails coherence.

Signal Layer 4: Historical Location Truthfulness Score
Every week, we build a truthfulness baseline for each worker — comparing their GPS-reported locations against their cell tower locations during normal (non-claim) working hours.

Honest worker: GPS and cell tower locations are consistently correlated during regular shifts
Chronic spoofer: GPS and cell tower diverge regularly, even during non-disruption periods
Implementation: Background passive sampling (opt-in, disclosed in ToS) during active shift hours. Workers with a GPS–tower divergence rate > 15% over 4 weeks are pre-flagged as elevated risk before any claim is filed.

Signal Layer 5: Micro-Timing of Claim Trigger vs. Alert Publication
Coordinated syndicates rely on Telegram alerts — someone monitors the IMD/GigShield system and broadcasts "alert has fired, spoof to zone X now." This introduces a detectable lag.

Genuine worker: was in the zone before the alert fired (their GPS shows zone presence for 30+ minutes pre-trigger)
Syndicate spoofer: GPS suddenly jumps to the zone within 0–8 minutes of the alert being published
Implementation: We log GPS zone entry timestamps continuously. A worker whose location entered the trigger zone fewer than 10 minutes before the trigger threshold was crossed is auto-flagged. We call this the Zone Pre-Presence Check (ZPPC).

Signal Layer 6: Coordinated Cluster Detection (Ring Identification)
500 workers acting simultaneously is statistically impossible to hide.

Implementation: When a trigger fires, we run a clustering algorithm across all simultaneously filed claims:

Are many claims originating from the same device IP subnet? (Suggests a shared hotspot or coordinated session)
Do multiple claims share the same GPS coordinates exactly or within 10 metres? (GPS spoofing apps often broadcast a single static coordinate)
Did a spike of new enrollments occur in this zone in the 48 hours before the disruption? (Pre-event enrollment surge = syndicate preparation)
Are claimants connected on the same Telegram/WhatsApp group? (Not directly detectable, but device-level social graph proxies can be inferred via shared contact hash comparisons at KYC — optional, disclosed)



Signal Layer 7: Passive Photo Verification (Soft, Optional)
For high-value claims (above ₹400 payout) or first-time claimants, GigShield optionally requests a single timestamped photo taken from the device camera.

The photo is not manually reviewed — it is passed through a lightweight on-device scene classifier (MobileNet-based) that checks: is this an outdoor environment? Is lighting/sky consistent with the reported weather event? (dark sky during storm, reduced visibility during fog)
This is opt-in and framed positively: "Verify your location in 5 seconds to fast-track your payout."
Workers who opt out are not penalised — their claim is routed through the standard BCS pipeline.


12.3 Behavioural Coherence Score (BCS) — Composite Model
Each signal produces a sub-score. The BCS is a weighted composite:
BCS = (0.05 × GPS_score)
    + (0.20 × Cell_Tower_score)
    + (0.20 × Motion_Pattern_score)
    + (0.20 × Platform_Activity_score)
    + (0.15 × ZPPC_score)
    + (0.15 × Cluster_Anomaly_score)
    + (0.05 × Photo_Verification_score)  ← 0 if opted out, redistributed proportionally

BCS range: 0.0 (certain fraud) → 1.0 (certain genuine)
Note: GPS carries only 5% weight. A perfect GPS spoof moves the BCS by at most 0.05.
Decision thresholds:
BCS RangeDecisionAction0.75 – 1.0✅ Auto-ApprovedPayout initiated immediately0.50 – 0.74🟡 Soft FlagPayout after 3-hour hold; secondary check runs0.25 – 0.49🔴 Hard FlagPayout held; manual review within 24 hours0.00 – 0.24⛔ BlockedClaim rejected; account flagged; escalated

12.4 The UX Balance — Not Penalising Honest Workers
This is the hardest problem. A genuine worker in a storm may have: poor GPS signal (causing coordinate drift), weak cell connectivity (causing tower mismatch), and no platform activity (because the app crashed in bad weather). Our anti-spoofing system must not punish them.
Principle 1: Benefit of the Doubt Threshold
A worker who scores 0.50–0.74 (Soft Flag) is not denied their payout. They receive it after a 3-hour hold. The hold exists to run secondary checks, not to create a barrier. We communicate this clearly:

"Your payout of ₹320 is being processed. We're running a quick verification due to high claim volume during this disruption. Expected by [time + 3 hours]. No action needed from you."

The worker is never told they are "suspected of fraud." The delay is framed as a volume/verification process, not an accusation.
Principle 2: Context-Aware Score Adjustment
During a genuine mass-disruption event (Red alert, large affected zone), we expect:

Many workers to have poor network connectivity (cell tower mismatch is expected)
Platform apps to be offline or unresponsive (platform activity signal is unreliable)

When a trigger fires at Red alert level, GigShield automatically reduces the weight of Cell_Tower_score and Platform_Activity_score in the BCS and increases the weight of Motion_Pattern_score and ZPPC_score. The model adapts to the event severity.
Principle 3: Appeal Flow (Human-in-the-Loop)
Any worker whose claim is Hard Flagged (BCS 0.25–0.49) receives an in-app appeal option:

Worker submits a 20-second voice note explaining their situation (low friction, works on 2G)
Worker can share a screenshot of the Blinkit/Zepto app showing their last shift
A human reviewer (GigShield ops) makes a decision within 24 hours
If approved on appeal, payout is released + the worker's historical truthfulness score is updated positively

Principle 4: First-Time Claimant Grace
A worker filing their very first claim ever is given a +0.10 BCS bonus (benefit of new entrant doubt). Syndicates exploit mass new enrollments — but an individual genuinely new worker deserves leniency on their first claim.
Principle 5: Transparent Scoring (Partial Disclosure)
