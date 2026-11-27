# Gear retirement visualization – brainstorm

Status: **Brainstorm done – next step is prototyping**

## Glossary (domain terms used in this doc)

| Term                     | Meaning                                                                                                                                                                                                  |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `RentalItem`             | A rentable item of type `gear` (table `RentalItems`). It groups one or more `GearInventoryItem`s.                                                                                                       |
| `GearInventoryItem`      | An entry in the gear inventory (table `GearInventory`) with `amount`, `details`, `productionDate?`, `purchaseDate?` and `lifespan`. In scope: only those linked to a `RentalItem`.                       |
| `amount`                 | The current amount of a `GearInventoryItem`: the initial amount minus the `ItemLostEvent` and `ItemArchivedEvent` amounts.                                                                               |
| Archived                 | A `GearInventoryItem` with `amount` 0. These are excluded.                                                                                                                                               |
| `RetirementDate`         | A guideline date, or `'missing info'` or `'infinite'` (see `calculateRetirementDate`).                                                                                                                   |
| `amount` (totals)        | The totals on the cards and chart add up the `amount` of the selected `GearInventoryItem`s and are shown as a plain number labelled "amount". No new term (Q8b).                                         |
| Retirement period        | A time bucket relative to today: overdue, < 1 year, 1–2 years, 2–3 years, 3–5 years, > 5 years (confirmed, Q9).                                                                                         |
| _To clarify_: `GearItem` | The detail page from the next story (to define in that story). For now there is no link (Q11b).                                                                                                          |

## Current system

- The `RetirementDate` is calculated as follows:
  - If a `purchaseDate` exists: `purchaseDate` + `lifespan`.
  - Otherwise, if a `productionDate` exists: `productionDate` + 1 year + `lifespan`.
  - Otherwise: `'missing info'`.
  - `lifespan` 0 means `'infinite'`.
- The `RetirementDate` badge (`retirementDate.vue`) has these states:
  - red: past the date
  - orange: less than 1 year left
  - green: otherwise
  - ⚠: missing info
  - ghost: infinite or archived
- The `RetirementDate` is shown only in `RentalItem` details (`/board/gear/:id`).
- The inventory overview uses `RentalItemWithAvailability`, which has no retirement info.
- The target page already exists and is empty: `app/pages/board/gear/retirement.vue`.
- No chart library is installed. Adding one is acceptable.

## Requirements

- **Usage**: the board uses the page once a year, at a varying moment, on both mobile and desktop.
- **Decision supported**: "Which `GearInventoryItem`s do we need to retire this year?"
- **Totals**: totals are sums of `amount` (pieces), not counts of `GearInventoryItem`s.
- **Time range**: periods are relative to today, not calendar years. Several years ahead is useful; "overdue + next year" matters most.
- **Grouping**: group by `RentalItem`; no `GearCategory`. Charts show totals, with a drill-down to details.
- **Missing info**: `GearInventoryItem`s with `'missing info'` are shown on this page.
- **Out of scope**:
  - Archiving (and any action) from this page
  - Replacement, budgeting and maintenance
  - Extra data
  - Topos
  - `GearInventoryItem`s that are not linked to a `RentalItem`

## Proposals

| #   | Proposal                                                                                                       | Status                                                   |
| --- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| A   | Summary cards with pieces per period: overdue / < 1 year / missing info                                         | ✅ Candidate                                              |
| B   | Forecast chart with pieces per period, as totals, clickable to drill down                                      | ✅ Candidate (variants below)                             |
| C   | Timeline/Gantt per `GearInventoryItem`                                                                         | ❌ ~250 rows, bad on mobile                               |
| D   | Heatmap: `RentalItem` × year                                                                                   | ❌ ~100 rows; `GearCategory` won't reduce this enough     |
| E   | Retirement list for the selected period, grouped by `RentalItem`                                               | ✅ Core (drill-down target)                               |
| F   | Lifespan progress bar per `GearInventoryItem`                                                                  | ❓ Optional detail in E                                   |
| G   | Projected stock curve                                                                                          | ❌ Needs extra data                                       |
| H   | Retirement info in the inventory overview                                                                      | ❌ Out of scope                                           |
| I   | Missing info list                                                                                              | ✅ On this page                                           |

### Chart variants (B)

| Variant | Description                                                                                                                         | Pros                                                                 | Cons                                                                             |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| B1      | Bars per yearly period: overdue, < 1 year, 1–2 years, 2–3 years, 3–5 years, > 5 years                                               | Simple; matches "overdue + 1 year"; few bars, so it works on mobile   | Coarse                                                                           |
| B2      | Bars per month for the next 24 months, plus one "overdue" bar                                                                       | Precise; shows peaks                                                  | 25 bars are crowded on mobile; less useful beyond 2 years                        |
| B3      | Cumulative line showing the pieces to retire by date X, with a draggable "horizon" marker                                           | Fully flexible horizon                                                | Harder to read for non-technical users; dragging is fiddly on mobile             |

### Drill-down variants

| Variant | Description                                                                                                                                                                               | Pros                                                      | Cons                                                                        |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------- |
| R1      | Click a bar or card to filter the list below (E). The list groups by `RentalItem` (collapsible, with the piece total per group), and each row is a `GearInventoryItem`.                   | One page; simple; works on mobile                          | A long list for wide periods                                                |
| R2      | Click a bar to show a second chart: horizontal bars of pieces per `RentalItem` in that period (top 10 + "other"). Click a `RentalItem` to see its `GearInventoryItem`s.                  | Visual at every level; quickly shows the "big" `RentalItem`s | Two clicks; extra chart                                                     |

| R1b     | Like R1, but a flat list of `GearInventoryItem`s sorted by `RetirementDate`, with no `RentalItem` grouping                                                                                | Shows the most urgent first; fewer clicks; maps to the Q10 columns | The same `RentalItem` is spread over several rows                           |

### List mock-ups (R1 vs R1b, with and without context)

Example data (today = 27 Nov 2026; selection = overdue + < 1 year):

| `RentalItem`   | `RentalItem` total `amount` | `GearInventoryItem` `amount` | `RetirementDate` |
| -------------- | --------------------------- | ---------------------------- | ---------------- |
| Quickdraws     | 30                          | 12                           | Mar 2026         |
| Quickdraws     | 30                          | 3                            | May 2027         |
| Harness size M | 6                           | 4                            | Jan 2027         |
| Rope 60m #3    | 1                           | 1                            | Oct 2026         |

**R1 – grouped, without context**

```text
▾ Quickdraws                  15
     12   🔴 Mar 2026
      3   🟠 May 2027
▸ Harness size M               4
▸ Rope 60m #3                  1
```

**R1 – grouped, with context**

```text
▾ Quickdraws             15 of 30
     12   🔴 Mar 2026
      3   🟠 May 2027
▸ Harness size M          4 of 6
▸ Rope 60m #3             1 of 1
```

**R1b – flat, without context** (Q10 columns)

```text
RentalItem       Amount  Retirement
Quickdraws           12  🔴 Mar 2026
Rope 60m #3           1  🔴 Oct 2026
Harness size M        4  🟠 Jan 2027
Quickdraws            3  🟠 May 2027
```

**R1b – flat, with context** (the context is per `RentalItem`, so it repeats on each row)

```text
RentalItem       Amount  Retirement   Retiring / total
Quickdraws           12  🔴 Mar 2026  15 / 30
Rope 60m #3           1  🔴 Oct 2026   1 / 1
Harness size M        4  🟠 Jan 2027   4 / 6
Quickdraws            3  🟠 May 2027  15 / 30
```

Observation: context fits naturally in R1, where it belongs to the group header. In R1b it repeats on each row, which is confusing.

### Draft page composition (v3)

1. Summary cards (A): overdue / < 1 year / missing info. The "overdue + < 1 year" card is selected by default.
2. Forecast chart (B1). The selected period is highlighted.
3. Retirement list for the selection. Prototype four list variants and compare them:
   - R1 without context
   - R1 with context
   - R1b without context
   - R1b with context
4. Missing info list (I), collapsed by default.

## Next step: prototypes

Build prototypes on `/board/gear/retirement` and test them with board members. Things to try out:

- **List**: the four variants (R1/R1b × with/without context).
- **Columns**: the list columns (start: `RentalItem` name, `amount`, `RetirementDate`).
- **Mobile**: readability of B1 and the cards on mobile.
- **Missing info**: how the list handles the large number of `GearInventoryItem`s with `'missing info'`.

## Open questions

- None at the moment. Open questions come back after the prototypes have been tested.

## Decisions log

- The page is `/board/gear/retirement` (existing, empty).
- Totals sum `amount` (Q1), shown as a plain number labelled "amount" (Q8b).
- Periods are relative to today; the review moment varies (Q2).
- Group by `RentalItem`; no `GearCategory`; charts show totals with a drill-down (Q3).
- No archiving or other actions on the page (Q4).
- Missing info is shown on this page (Q5).
- Multi-year forecast, with a focus on overdue + 1 year (Q6).
- Unlinked `GearInventoryItem`s are out of scope (Q7).
- The retirement periods are confirmed (Q9).
- Starting columns: `RentalItem` name, `amount` and `RetirementDate`, to be refined by trying them out (Q10).
- No link from list rows for now. A link to the `GearItem` detail page may come in the next story (Q11, Q11b).
- R1 and R1b, each with and without context, all move on to prototyping (Q12b).
- The chart is B1.
- C, D, G and H are rejected.
