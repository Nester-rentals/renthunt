# Slide: Who Does What
**Position**: New Slide #3 (Operational Mechanics Series)  
**Status**: Draft — Pending validation  
**Last Updated**: 2026-01-15

---

## Headline

**Hebrew**: *"מי אחראי על מה. בדיוק."*  
**English**: "Who's responsible for what. Exactly."

---

## Core Concept

Israeli investors will ask: "When something goes wrong, who's on the hook?" This slide answers that directly with a responsibility matrix. No ambiguity.

---

## The Responsibility Matrix

| Action | Landlord | Renter | Nester | Local Rep |
|--------|:--------:|:------:|:------:|:---------:|
| **List property** | ✓ Provides info | — | Verifies accuracy | Physically confirms |
| **Set price** | ✓ Decides | — | Shows market data | — |
| **Verify listing** | — | — | Quality checks | ✓ On-site inspection |
| **Match renters** | — | Sets preferences | ✓ Algorithm | — |
| **Schedule viewing** | Approves times | Requests slot | ✓ Coordinates | — |
| **Conduct viewing** | — | Attends | — | ✓ Shows property |
| **Collect feedback** | — | ✓ Submits (mandatory) | Aggregates | — |
| **Negotiate terms** | ✓ Final say | ✓ Proposes | Mediates via platform | — |
| **Draft contract** | Reviews | Reviews | ✓ Facilitates | — |
| **Hold deposit** | — | Deposits funds | ✓ Escrow (holds) | — |
| **Release deposit** | Requests release | Confirms condition | ✓ Arbitrates | — |
| **Handle disputes** | Provides evidence | Provides evidence | ✓ Mediates | Documents |

---

## Visual Layout

```
┌────────────────────────────────────────────────────────────────────────────┐
│                                                                            │
│  "מי אחראי על מה. בדיוק."                                                  │
│   Who's responsible for what. Exactly.                                     │
│                                                                            │
│  ═══════════════════════════════════════════════════════════════════════   │
│                                                                            │
│  [FOUR-COLUMN RESPONSIBILITY MATRIX]                                      │
│                                                                            │
│       LANDLORD        RENTER         NESTER         REP                   │
│       🏠               👤              🛡️             🚶                    │
│       ────────        ────────       ────────       ────────              │
│       Owns            Searches       Platform       On-ground             │
│       Decides         Chooses        Mediates       Verifies              │
│       Receives        Pays           Holds          Shows                 │
│                                                                            │
│  ═══════════════════════════════════════════════════════════════════════   │
│                                                                            │
│  [KEY ACCOUNTABILITY CALLOUTS]                                            │
│                                                                            │
│  ┌─────────────────────────────────────────────────────────────────────┐  │
│  │  💰 MONEY         → Nester holds. Never landlord, never renter.     │  │
│  │  📋 VERIFICATION  → Rep confirms. Not landlord self-report.         │  │
│  │  ⚖️  DISPUTES     → Nester mediates. Documented evidence only.      │  │
│  │  📝 CONTRACT      → Nester facilitates. Standard terms.             │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
│                                                                            │
│  ───────────────────────────────────────────────────────────────────────   │
│                                                                            │
│  [BOTTOM LINE]                                                             │
│  "כל צד יודע את התפקיד שלו. אין אפור."                                     │
│   Every party knows their role. No gray areas.                            │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘
```

---

## Key Accountability Points (Speaker Notes)

### 💰 Money Flow
- **Deposit**: Renter → Nester (escrow) → Released to landlord only after move-out confirmation
- **Rent**: Direct landlord-tenant (Nester facilitates, doesn't hold monthly rent)
- **Fees**: Landlord pays subscription. Renter pays nothing.

### 📋 Verification Chain
- **Landlord claims** → **Rep verifies** → **Platform publishes**
- No self-reported listings. Every property physically visited.

### ⚖️ Dispute Resolution
- All communication logged in platform
- Neither side can claim "I never said that"
- Nester mediates based on documented evidence only

### 📝 Contract Terms
- Platform provides standard contract framework
- Customizations allowed but logged
- Both parties sign digitally through platform

---

## Hebrew Callouts

| Accountability | Hebrew |
|----------------|--------|
| Money | *"הכסף עובר דרכנו. תמיד."* |
| Verification | *"הנציג היה שם. זה לא self-report."* |
| Disputes | *"הכל מתועד. אין מילה נגד מילה."* |
| Contract | *"חוזה סטנדרטי. בלי הפתעות."* |

---

## What This Slide Answers

**Investor question**: "What happens when a landlord claims the apartment was damaged?"

**Answer**: 
1. Deposit is in Nester escrow (not with landlord)
2. Both parties submit evidence through platform
3. Nester mediates based on documented communication
4. Funds released per mediation outcome

**Investor question**: "What if the listing photos are fake?"

**Answer**:
1. Local rep physically visited and verified before listing went live
2. Post-viewing feedback flags misleading listings
3. Fairness ranking drops, landlord loses platform trust score

---

## Source Documentation

- **Legal Architecture**: `/persistent_context/foundation/business_model.md` (Apartment ↔ Nester direct relationship)
- **Local Reps Model**: `/persistent_context/foundation/business_model.md` (salaried verification)
- **Escrow**: `/persistent_context/foundation/business_model.md` (free, UVP not revenue)
- **Feedback System**: `/persistent_context/foundation/domain_model.md` (dual ranking)

---

## Advisor Gap Addressed

From `advisor-feedback-deck.md`:
> "Who is responsible if the apartment isn't as described? Who holds the deposit? Who mediates?"

**This slide**: Complete responsibility matrix with no ambiguity.

---

*Part of the "Operational Trust Chain" slide series addressing advisor feedback on product mechanics.*
