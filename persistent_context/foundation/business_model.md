# Business Model - Nester

**Last Updated**: 2025-12-14  
**Status**: Defined — Ready for deck implementation  
**Validated By**: Stakeholder discussion (Dec 14, 2025)

---

## Model Overview

**Type**: Landlord-only subscription marketplace  
**Renter Cost**: Free (platform + escrow)  
**Revenue Source**: Yearly landlord subscriptions

---

## Legal Architecture

```
┌─────────────┐                    ┌─────────────┐
│   LANDLORD  │◄── Legal ────────►│   NESTER    │
└─────────────┘    Relationship    └──────┬──────┘
                                          │
                                   Medium/Channel
                                          │
                                   ┌──────▼──────┐
                                   │   RENTER    │
                                   └─────────────┘
```

### Relationship Structure
- **Apartment ↔ Nester**: Direct legal relationship (listing agreement)
- **Renter ↔ Landlord**: ONLY through Nester's medium
- **Third-party agents**: Eliminated from dynamic
- **Escrow**: Free, integrated into platform (UVP, not revenue)

### What Nester Owns
1. **Discovery** — Matching algorithm, swipe interface
2. **Communication channel** — All renter-landlord messaging
3. **Escrow** — Deposit and payment intermediation (free)
4. **Viewings** — Local reps show apartments (only non-digital touchpoint)
5. **Contract facilitation** — Platform-mediated signing

---

## Local Reps Model

**Employment Type**: Fixed monthly salary (not commission-based)  
**Target Hiring Pool**: Real estate agents seeking income stability  
**Value Proposition to Agents**: Predictable salary in declining/volatile market

**Operational Goal**: Everything except physical viewings translated to interface features

---

## Revenue Model: Landlord Yearly Subscription

### Four Pricing Brackets

| Bracket | Target Segment | Description |
|---------|----------------|-------------|
| **1. Studential** | Student housing | Shared apartments, university proximity |
| **2. Bachelor Pads** | Solo professionals | 1-2 rooms, urban locations |
| **3. Family Homes** | Families | 3+ bedrooms, established neighborhoods |
| **4. High-End** | Luxury market | Premium locations, high-spec finishes |

### Pricing Formula

```
final_price = base_market_rate[bracket] × promotion_pricing
```

| Variable | Description |
|----------|-------------|
| `base_market_rate` | Flat yearly fee per bracket (manually set for MVP) |
| `promotion_pricing` | Global multiplier for discounts/campaigns (default: 1.0) |

### Bracket Assignment: Points System

Properties are scored using modifiers. Total points determine bracket assignment via defined cutoff thresholds.

**Points are for classification only** — they do not affect price within bracket.

#### Modifier Table

| Category | Parameter | Modifier |
|----------|-----------|----------|
| **Layout** | 3+ rooms | +0.15 |
| | Multi-floor | +0.20/floor |
| | Open plan | +0.10 |
| **Location** | Center/uni <2km (TLV/Haifa) | +0.25 |
| | Suburbs | -0.10 |
| | Views/sea | +0.15 |
| **Quality/Age** | New build (<10 yrs) | +0.20 |
| | Renovated | +0.15 |
| | Pre-2000 | -0.10 |
| **Amenities** | Elevator | +10 sqm equiv |
| | Furnished | +0.15 |
| | Smart home | +0.10 |
| **Outdoor** | Balcony/terrace | +0.5× sqm |
| | Private garden/patio | +1× sqm |
| | Parking spot | +25 sqm equiv |

#### sqm-Equivalent Modifiers
- Elevator: +10 sqm equivalent
- Parking: +25 sqm equivalent
- Outdoor spaces: Calculated as fraction/full sqm added

**Note**: `base_market_rate` is loosely informed by market per-sqm rates but decoupled for manual adjustment.

### Bracket Cutoffs

**TBD** — To be defined based on market analysis. Format:
```
studential:    0 - X points
bachelor:      X+1 - Y points
family:        Y+1 - Z points
high_end:      Z+1+ points
```

### base_market_rate Values

**TBD** — To be set per bracket for MVP launch.

---

## Unit Economics (Placeholder)

| Metric | Value | Notes |
|--------|-------|-------|
| **ARPU (Landlord)** | TBD | Weighted average across brackets |
| **CAC (Landlord)** | TBD | Sales/marketing to acquire listing |
| **LTV** | TBD | Average subscription duration × ARPU |
| **Rep Cost** | Fixed salary | Monthly per rep |
| **Apartments per Rep** | TBD | Viewing capacity constraint |

---

## Competitive Advantage of Model

1. **Zero renter friction** — Free platform, free escrow = maximum adoption
2. **Trust as infrastructure** — Owning the channel creates defensible moat
3. **Predictable revenue** — Yearly subscriptions, not transaction-based
4. **Scalable ops** — Fixed rep costs, everything else is software
5. **Landlord lock-in** — Escrow + communication channel = switching cost

---

## Key Investor Points

- **Landlords pay, renters don't** — Classic marketplace asymmetry
- **Escrow is UVP, not revenue** — Builds trust, not margin
- **Formula-based pricing** — Transparent, scalable, defensible
- **Local reps = quality control** — Solves verification problem, fixed cost

---

*Last updated: December 14, 2025*
