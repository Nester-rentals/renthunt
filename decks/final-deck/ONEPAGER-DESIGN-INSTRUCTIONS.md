# Nester Onepager — Design Instructions

**Companion to**: `ONEPAGER-DRAFT.md` (v3.0)  
**Date**: January 29, 2026  
**Format**: A4 (210mm × 297mm), Single Page, Print-Ready PDF

---

## Design Agent Brief

You are designing a **single-page investor document** for Nester, an Israeli rental platform startup. The content is finalized in the companion markdown file. Your task is to translate the narrative into a visually compelling A4 layout.

### Critical Design Constraints

| Constraint | Requirement |
|------------|-------------|
| **Format** | A4 portrait, single page |
| **Content** | ~400 words + Hebrew text + source links |
| **Bleed** | 3mm if printing, none for digital |
| **Export** | PDF (print-ready) + PNG (screen) |
| **Accessibility** | WCAG AA contrast ratios minimum |

### Bilingual Treatment

The document contains **Hebrew phrases with English translations**. These are authentic voices from Israeli renters and must be treated as **visual anchors**, not afterthoughts.

- Hebrew reads **right-to-left**
- English translations appear in *italics* beneath or inline
- Hebrew phrases should have **visual prominence** (accent color, pull-quote treatment, or dedicated column space)

---

## Cognitive Psychology Framework

Per Yablonski's *Laws of UX* and Duarte's *Resonate*:

| Principle | Application |
|-----------|-------------|
| **Miller's Law** | 6 sections = within 7±2 cognitive chunks |
| **Peak-End Rule** | Final line ("building what comes next") must be memorable |
| **Aesthetic-Usability Effect** | Beautiful = perceived as trustworthy |
| **Jakob's Law** | Follow familiar investor onepager conventions |
| **Problem-Solution Structure** | Pain → Inflection → Solution → Proof → Close |

### Dual-Process Theory Application

| System | Trigger Elements |
|--------|------------------|
| **System 1** (Automatic) | Hebrew phrases, warm colors, visual pain metaphors |
| **System 2** (Deliberate) | Stats, math section, source links |

---

# VARIATION A: D1 CLEAN CREDIBILITY

**Design Philosophy**: Swiss modernist grid. Data-forward. Minimalist trust.

### Grid & Layout

```
┌─────────────────────────────────────────────────────┐
│ HEADER                                          5%  │
│ [Logo wordmark]              [Tagline: HEB + EN]    │
├─────────────────────────────────────────────────────┤
│ PAIN SCENE                                     25%  │
│ Full-width narrative text block                     │
│ Hebrew phrases inline with body text                │
├─────────────────────────────────────────────────────┤
│ GENERATIONAL SHIFT                             20%  │
│ ┌──────────────────────┬──────────────────────┐     │
│ │ Main narrative       │ Pull quote:          │     │
│ │ text continues...    │ "הנדל"ן בארץ תמיד    │     │
│ │                      │ רק עולה"             │     │
│ └──────────────────────┴──────────────────────┘     │
├─────────────────────────────────────────────────────┤
│ SOLUTION                                       10%  │
│ Centered single column, generous white space        │
├─────────────────────────────────────────────────────┤
│ THE MATH                                       15%  │
│ ┌───────────┬───────────┬───────────┬─────────┐     │
│ │   ₪46B    │   830K    │  ₪30K+    │ Nester  │     │
│ │  market   │ households│ extraction│  model  │     │
│ └───────────┴───────────┴───────────┴─────────┘     │
├─────────────────────────────────────────────────────┤
│ WHY NOW + CLOSE                                20%  │
│ Two columns: Why Now | Not Disruption              │
├─────────────────────────────────────────────────────┤
│ FOOTER                                          5%  │
│ [Contact info]                    [Source links]    │
└─────────────────────────────────────────────────────┘
```

### Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Primary Text** | `#1a1a1a` | All body text, headers |
| **Background** | `#ffffff` | Page background |
| **Accent** | `#f59e0b` | Stats only (₪46B, 830K, ₪30K) |
| **Muted** | `#6b7280` | Source links, captions |

### Typography

| Element | Font | Size | Weight |
|---------|------|------|--------|
| **Logo** | Inter | 14pt | Bold |
| **Tagline (HEB)** | Heebo | 11pt | Medium |
| **Tagline (EN)** | Inter | 9pt | Regular |
| **Section Headers** | Inter | 14pt | Bold |
| **Body** | Inter | 10pt | Regular |
| **Hebrew Phrases** | Heebo | 10pt | Medium |
| **Stats** | Inter | 28pt | Bold |
| **Footer** | Inter | 8pt | Regular |

### Spacing

- **Margins**: 15mm all sides
- **Section gaps**: 8mm
- **Line height**: 1.4 for body, 1.2 for headers
- **Paragraph spacing**: 4mm

### Pop-Out Effect

- **Only** the three stat numbers get accent color
- Everything else is grayscale
- Creates immediate scan path: Pain → Stats → Close

### Images/Illustrations

**None.** Pure typography. Trust through restraint.

---

# VARIATION B: D3 WARMTH

**Design Philosophy**: Emotional narrative flow. Cultural intimacy. Warmth as trust.

### Grid & Layout

```
┌─────────────────────────────────────────────────────┐
│ HERO                                           10%  │
│         [Logo centered, subtle shadow]              │
│     למצוא דירה, לעשות ממנה בית                      │
│     Find an apartment, make it a Home.              │
├─────────────────────────────────────────────────────┤
│ PAIN SCENE                                     30%  │
│ ┌────────┬────────────────────────────────────┐     │
│ │ Hebrew │                                    │     │
│ │ margin │  English narrative flows here...   │     │
│ │ callout│                                    │     │
│ │        │  More text continues...            │     │
│ │ שלושה  │                                    │     │
│ │ חודשים │                                    │     │
│ └────────┴────────────────────────────────────┘     │
├─────────────────────────────────────────────────────┤
│ INFLECTION MOMENT                              10%  │
│         ╔═══════════════════════════════╗           │
│         ║  ברוכים הבאים לג'ונגל.        ║           │
│         ║  Welcome to the jungle.       ║           │
│         ╚═══════════════════════════════╝           │
├─────────────────────────────────────────────────────┤
│ GENERATIONAL SHIFT                             15%  │
│ [Warm background band #faf8f5]                      │
│ Narrative text with "הנדל"ן בארץ" as pullquote     │
├─────────────────────────────────────────────────────┤
│ SOLUTION + MATH                                20%  │
│ Integrated prose with stats inline                  │
│ "₪46 billion changes hands..."                      │
├─────────────────────────────────────────────────────┤
│ CLOSE                                          15%  │
│                                                     │
│     NOT DISRUPTION—REPLACEMENT.                     │
│                                                     │
│     We're building what comes next.                 │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Primary Text** | `#2d2d2d` | Body text |
| **Background** | `#faf8f5` | Warm off-white |
| **Accent Warm** | `#e07a5f` | Hebrew phrases, key moments |
| **Accent Cool** | `#81b29a` | Solution section highlight |
| **Muted** | `#8b8680` | Source links |

### Typography

| Element | Font | Size | Weight |
|---------|------|------|--------|
| **Logo** | Playfair Display | 16pt | Bold |
| **Tagline (HEB)** | Frank Ruhl Libre | 18pt | Medium |
| **Tagline (EN)** | Source Serif Pro | 11pt | Italic |
| **Section Headers** | Playfair Display | 13pt | Bold |
| **Body** | Source Serif Pro | 10pt | Regular |
| **Hebrew Phrases** | Frank Ruhl Libre | 12pt | Medium |
| **Hebrew Margin** | Frank Ruhl Libre | 14pt | Bold |
| **Stats** | Source Serif Pro | 10pt | Bold (inline) |
| **Close Line** | Playfair Display | 18pt | Bold |

### Spacing

- **Margins**: 18mm sides, 15mm top/bottom
- **Hebrew margin column**: 35mm width
- **Section gaps**: 6mm (flowing, not rigid)
- **Line height**: 1.5 for body (generous)

### Pop-Out Effect

- Hebrew phrases in **coral accent** (#e07a5f)
- "ברוכים הבאים לג'ונגל" as **visual centerpiece** with subtle box
- Close section: largest type, maximum visual weight

### Texture/Illustration

- **Optional**: Very subtle paper texture on background (5% opacity)
- **No illustrations** — let the words carry emotional weight
- Rounded corners on any boxes (8px radius)

---

# VARIATION C: D1+D3 HYBRID

**Design Philosophy**: Strategic balance. Clean structure earns trust; warm moments create connection.

### Grid & Layout

```
┌─────────────────────────────────────────────────────┐
│ HEADER                                          8%  │
│ [Logo]                    [למצוא דירה... / Find...] │
├─────────────────────────────────────────────────────┤
│ PAIN ZONE                                      28%  │
│ ┌───────┬─────────────────────────────────────┐     │
│ │ CORAL │                                     │     │
│ │ Hebrew│  English narrative text flows here  │     │
│ │ accent│  with Hebrew inline translations... │     │
│ │ column│                                     │     │
│ │       │  "הפסיקו לענות לטלפונים."           │     │
│ │       │  They stopped answering.            │     │
│ └───────┴─────────────────────────────────────┘     │
├─────────────────────────────────────────────────────┤
│ INFLECTION                                     12%  │
│ ┌─────────────────────────────────────────────┐     │
│ │  [Warm gray background #f8fafc]             │     │
│ │  "הנדל"ן בארץ תמיד רק עולה"                 │     │
│ │  Real estate only goes up.                  │     │
│ │  That belief is cracking.                   │     │
│ └─────────────────────────────────────────────┘     │
├─────────────────────────────────────────────────────┤
│ SOLUTION                                       12%  │
│ Centered, clean, breathing room                     │
│ "We built the trust infrastructure..."              │
├─────────────────────────────────────────────────────┤
│ MATH ZONE                                      15%  │
│ ┌─────────────┬─────────────┬─────────────┐         │
│ │    ₪46B     │    830K     │   ₪30K+     │         │
│ │   market    │  households │  extracted  │         │
│ │  [BLUE]     │   [BLUE]    │   [BLUE]    │         │
│ └─────────────┴─────────────┴─────────────┘         │
├─────────────────────────────────────────────────────┤
│ WHY NOW                                        10%  │
│ Two short paragraphs, clean and direct              │
├─────────────────────────────────────────────────────┤
│ CLOSE                                           8%  │
│                                                     │
│     NOT DISRUPTION—REPLACEMENT.                     │
│     We're building what comes next.                 │
│                                                     │
├─────────────────────────────────────────────────────┤
│ FOOTER                                          7%  │
│ [Founder] [email] [phone]      [nester.rentals]     │
│ [Source links in small text]                        │
└─────────────────────────────────────────────────────┘
```

### Color Palette

| Role | Hex | Usage |
|------|-----|-------|
| **Primary Text** | `#334155` | Dark slate for body |
| **Background** | `#ffffff` | Clean white |
| **Section BG** | `#f8fafc` | Warm gray bands |
| **Coral Accent** | `#f97316` | Hebrew phrases only |
| **Blue Accent** | `#3b82f6` | Stats/numbers only |
| **Muted** | `#94a3b8` | Source links, captions |

### Typography

| Element | Font | Size | Weight |
|---------|------|------|--------|
| **Logo** | DM Sans | 14pt | Bold |
| **Tagline (HEB)** | Heebo | 14pt | Medium |
| **Tagline (EN)** | DM Sans | 10pt | Regular |
| **Section Headers** | DM Sans | 12pt | Bold |
| **Body** | DM Sans | 10pt | Regular |
| **Hebrew Phrases** | Heebo | 11pt | Medium |
| **Hebrew Accent Col** | Heebo | 10pt | Bold |
| **Stats** | DM Sans | 32pt | Bold |
| **Stats Label** | DM Sans | 8pt | Medium |
| **Close Headline** | DM Serif Display | 16pt | Regular |
| **Close Body** | DM Sans | 11pt | Medium |

### Spacing

- **Margins**: 16mm all sides
- **Hebrew accent column**: 25mm width, coral left border (2px)
- **Section gaps**: 6mm
- **Stat boxes**: 4mm padding, 6px rounded corners
- **Line height**: 1.45

### Pop-Out Effect

- Hebrew phrases: **Coral** (#f97316) = System 1 cultural triggers
- Stat boxes: **Blue** (#3b82f6) = System 2 analytical anchors
- Close section: **Isolated**, largest text, bold

### Visual Elements

- **Stat boxes**: Light blue background (#eff6ff), blue text, rounded corners
- **Hebrew accent column**: 2px coral left border, no background
- **Section backgrounds**: Alternating white and warm gray (#f8fafc)
- **No illustrations, no images**

---

## Source Link Treatment (All Variations)

Source links appear at the **bottom of each section** in small muted text:

```
Sources: Secret Tel Aviv Facebook • Mako Consumer • Globes • TheMarker
```

**Format**: 7pt, muted gray, bullet-separated, no underlines

---

## Export Specifications

| Output | Specs |
|--------|-------|
| **PDF (Print)** | CMYK, 300dpi, 3mm bleed, PDF/X-1a |
| **PDF (Digital)** | RGB, no bleed, optimized for screen |
| **PNG (Preview)** | RGB, 2x resolution (1190 × 1684px) |

---

## Verification Checklist

Before finalizing, verify:

- [ ] All Hebrew text renders correctly (RTL direction)
- [ ] Contrast ratios meet WCAG AA (4.5:1 for body text)
- [ ] Stats are immediately scannable (3-second test)
- [ ] Close line is the most visually prominent text
- [ ] Source links are readable but unobtrusive
- [ ] Total cognitive chunks ≤ 7 (Miller's Law)
- [ ] Emotional arc builds to finale (Peak-End Rule)

---

**Select one variation to proceed with design execution.**
