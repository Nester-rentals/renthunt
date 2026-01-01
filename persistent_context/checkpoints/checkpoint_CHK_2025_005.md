# Checkpoint CHK_2025_005
**Created**: December 16, 2025 09:30 UTC+2  
**Session**: Factual Validation + Slide Entity Architecture  
**Status**: ✅ Factual Validation COMPLETE — Ready for Narrative Reconstruction
**PALETTE UPDATED**: December 21, 2025 — Peach Rose + Ocean Breeze direction

---

## Checkpoint Summary

This checkpoint marks the completion of factual validation for the investor deck. All claims have been assessed against the preliminary research, verified data has been mapped to slides, and memory graph entities have been created for persistent tracking.

### What Was Accomplished

**Factual Validation Complete**:
1. ✅ Reviewed all claims in locked deck narratives
2. ✅ Identified sourced vs unsourced data
3. ✅ Dropped all claims without verifiable sources
4. ✅ Mapped verified data to specific slides
5. ✅ Updated business model from 2% commission to landlord yearly subscription
6. ✅ Created memory graph entities for all 11 slides

**Techniques Applied** (from Strategic Communication Architect):
- **Self-Ask Pattern**: Identified what we know, what we need to know, assumptions to challenge
- **Chain of Knowledge**: Grounded all slide content in verified citations
- **Tree of Thought**: Explored data-to-slide mapping across multiple dimensions
- **Consensus Architecture**: Created persistent memory graph for cross-session reference

---

## Verified Data Summary

### Israel Market
| Data Point | Value | Source |
|------------|-------|--------|
| Annual rental spend | NIS 46B (~$12.6B) | YnetNews [^8_8][^8_9] |
| Rental households | 830,000 | BuyItInIsrael [^3_4] |
| % households renting | 28-33% | BuyItInIsrael, Globes |
| Tel Aviv young adults renting | 67% | Jerusalem Institute [^3_9] |
| Standard lease duration | 1 year | Market standard [^8_5] |

### Yad2 Competitor
| Data Point | Value | Source |
|------------|-------|--------|
| Monthly visitors | 9.3M | SimilarWeb [^3_24] |
| Trustpilot rating | 1.8★ | Trustpilot AU [^5_8] |
| Valuation | $950M-$1.2B | Globes/Calcalist [^8_11][^3_22] |
| Revenue 2024 | ~NIS 900M | Calcalist [^8_10] |
| Real estate % of revenue | 56% | Calcalist [^8_10] |

### Roommate Market
| Data Point | Value | Source |
|------------|-------|--------|
| 2024 market size | $1.42B | Dataintelo [^3_5], GrowthMarket [^3_6] |
| 2033 projected | $4.22B | Same sources |
| CAGR | 12.8% | Same sources |

### PropTech / Why Now
| Data Point | Value | Source |
|------------|-------|--------|
| PropTech VC Q1 2025 | $2.06B | CRETI [^3_37] |
| Israel PropTech market | $1.7B | Ken Research [^3_23] |
| US cost-burdened renters | 51.8% (22.6M households) | NLIHC [^3_13] |

### Pricing Bracket Rent Ranges
| Bracket | Rent Range (NIS/mo) | Source |
|---------|---------------------|--------|
| Studential | ₪3,500-4,500 | Ulpan4u [^9_5], Israel Hayom [^9_6] |
| Bachelor | ₪4,500-6,500 | BuyItInIsrael [^9_9], Jerusalem RE [^9_8] |
| Family | ₪6,500-10,000 | Sands of Wealth [^9_10] |
| High-End | ₪12,000+ | LeFigaro [^9_11], Global Property Guide [^9_13] |

---

## Claims Dropped (Unsourced)

| Claim | Reason |
|-------|--------|
| "2.1 million Israeli renters" | Derived (830K × ~2.5), not sourced |
| "78% need roommates to afford rent" | No source in research |
| "847 families lost ₪15,000 to scams" | No source in research |
| "40% report being scammed" | Reference unclear, no direct citation |
| "70% hate their rental platform" | Conflated with Yad2-specific rating |
| "$13.13B TAM" | Calculated, not directly sourced |
| All Y1-Y5 revenue projections | Based on old 2% commission model |

---

## Deck Structure — Complete Slide Status

| # | Slide | Status | Direction | Data Status | Memory Graph Entity |
|---|-------|--------|-----------|-------------|---------------------|
| 0 | Hero | ✅ LOCKED | D3 Warm | ✅ Complete | `nester-deck-narrative-hero-001` |
| 1 | Problem | ✅ LOCKED | D3 Emotional | ⚠️ **NEEDS UPDATE** | `nester-deck-narrative-problem-001` |
| 2 | Solution | ✅ LOCKED | D1+D3 | ⚠️ Benchmarks only | `nester-deck-narrative-solution-001` |
| 3 | Market | 🔄 PENDING | D1+D3 | ✅ **VERIFIED READY** | `nester-deck-slide-market-001` |
| 4 | Competitors | 🔄 PENDING | D1 | ✅ **VERIFIED READY** | `nester-deck-slide-competitors-001` |
| 5 | Business Model | 📝 DRAFT | D1+D3 | ✅ **VERIFIED READY** | `nester-deck-slide-business-model-001` |
| 6 | Traction | 🔄 PENDING | D1 | ❌ Needs user input | `nester-deck-slide-traction-001` |
| 7 | Projections | 🔄 PENDING | D1 | ❌ Needs recalculation | `nester-deck-slide-projections-001` |
| 8 | Why Now | 🔄 PENDING | D2+D3 | ✅ **VERIFIED READY** | `nester-deck-slide-why-now-001` |
| 9 | The Ask | 🔄 PENDING | D1 | ❌ Needs user input | `nester-deck-slide-the-ask-001` |
| 10 | Vision | ✅ LOCKED | D2+D3 | ✅ Complete | `nester-deck-narrative-vision-001` |

---

## Memory Graph Entities Created This Session

### New Slide Entities (7)
| UUID | Type | Status |
|------|------|--------|
| `nester-deck-slide-market-001` | Deck Slide | PENDING |
| `nester-deck-slide-competitors-001` | Deck Slide | PENDING |
| `nester-deck-slide-business-model-001` | Deck Slide | DRAFT |
| `nester-deck-slide-traction-001` | Deck Slide | PENDING |
| `nester-deck-slide-projections-001` | Deck Slide | PENDING |
| `nester-deck-slide-why-now-001` | Deck Slide | PENDING |
| `nester-deck-slide-the-ask-001` | Deck Slide | PENDING |

### Relationships Created (15)
- 8 `FOLLOWS_AFTER` relationships (deck flow sequence)
- 7 `FOLLOWS_STRATEGY` relationships (direction alignment)

### Observations Added (3)
- `nester-deck-narrative-problem-001`: Factual validation issues identified
- `nester-deck-narrative-solution-001`: Benchmark-only status documented
- `nester-deck-direction-strategy-001`: Factual reframe session recorded

---

## Business Model Update

**Previous Model** (from Perplexity research):
- 2% commission on first year's rent
- Paid by landlords or roommate groups upon lease signing

**Current Model** (Dec 14-16, 2025 stakeholder decision):
- Landlord yearly subscription
- Four pricing brackets: Studential, Bachelor, Family, High-End
- Free escrow as UVP (not revenue)
- Salaried local reps for viewings

**Impact**: All revenue projections need recalculation

---

## Next Session Objectives

### HIGH Priority
1. **Reframe Problem Slide** — Update claims to verified data only
2. **Draft Market Slide narrative** — Verified data ready
3. **Draft Competitors Slide narrative** — Verified data ready
4. **Draft Why Now Slide narrative** — Verified data ready

### MEDIUM Priority
5. **Set subscription pricing** — Define `base_market_rate` per bracket
6. **Recalculate projections** — Unit economics for subscription model

### LOW Priority (Needs User Input)
7. **Traction Slide** — MVP status, user validation, waitlist
8. **The Ask Slide** — Funding amount, use of funds

---

## Files Updated This Session

| File | Change |
|------|--------|
| `active_session.md` | Updated with factual validation results, next session objectives |
| `progress_tracker.md` | Added factual validation phase, updated slide status table |
| `LOCKED_deck_narrative_decisions.md` | Added factual validation annotations, memory graph references |
| `business_model.md` | Created Dec 14 with full subscription model details |

---

## How to Resume Next Session

1. **Read this checkpoint** for factual validation context
2. **Query memory graph** for slide entities:
   ```
   mcp4_search_entities(type="Deck Slide")
   ```
3. **Read verified data** in each slide entity's `verified_data` field
4. **Start with**: Problem Slide reframe OR Market/Competitors/Why Now narrative drafting
5. **Reference**: `/persistent_context/branding/LOCKED_deck_narrative_decisions.md` for locked directions

---

## Session Artifacts

### Primary Documents
- `/persistent_context/branding/LOCKED_deck_narrative_decisions.md` — Updated with factual annotations
- `/persistent_context/foundation/business_model.md` — Complete subscription model
- `/persistent_context/perplexity-prelim-research.md` — Source research (citations)

### Memory Graph
- 11 slide entities with verified_data and narrative structure
- 15 relationships establishing deck flow
- 3 factual validation observations

---

*Checkpoint created: December 16, 2025 09:30 UTC+2*  
*Next checkpoint: After narrative reconstruction complete*
