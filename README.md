# Permutation Rank Register

An independent mathematical workbench for the 720 possible arrangements of six distinct symbolic tiles A–F. Reorder a draft arrangement or select its exact lexicographic rank, then inspect the factorial digits and inverse unranking. No real data ranking, prediction or scheduling is modeled.

![Original six-ribbon permutation illustration](site/art/register.svg)

[Open the register](https://brajesh31-dev.github.io/permutation-rank-register/) · [Model](docs/MODEL.md) · [Sources](docs/PROVENANCE.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Testing](docs/TESTING.md)

## Explore the order
The six tiles are fixed and distinct. A permutation uses each exactly once. Lexicographic order compares arrangements from left to right, using A<B<C<D<E<F. Ranks are zero-based: A B C D E F is rank0; F E D C B A is rank719. Native rank input directly unranks into the draft order. Alternatively choose a tile from a native dropdown and move it one position earlier or later using keyboard-accessible buttons. The draft rank updates automatically. At the boundaries the unavailable direction is disabled. Invalid typed rank disables Apply and reorder buttons, leaving the applied state unchanged.

| Arrangement | Rank | Inversions |
|---|---:|---:|
| A B C D E F | 0 | 0 |
| B A C D E F | 120 | 1 |
| D A B C E F | 360 | 3 |
| F E D C B A | 719 | 15 |

The applied and draft ribbon maps are original SVG diagrams. The top row is the fixed source symbol order; the bottom row is the arrangement. Each ribbon leads from one source symbol to its actual target position. A separate labeled tile strip supplies the exact order without color. Apply changes only valid distinct drafts; Undo restores prior applied order and Reset returns to rank0. Presets remain draft-only until applied.

## Exact factorial arithmetic
The factorial weights are 5!,4!,3!,2!,1!,0! = 120,24,6,2,1,1. At each position, count the available symbols smaller than the symbol occupying that position; this is the factorial or Lehmer digit. Remove that symbol and continue. The rank is the sum of digit×weight contributions. The digits also count the smaller symbols to the right, so their sum equals the inversion count. Unranking selects the symbol at index floor(rank/weight) among remaining sorted symbols, replaces the remainder by rank mod weight, and repeats. For the bounded six-tile register, every rank and inverse is exact small-integer arithmetic.

```mermaid
flowchart TD
 A[Draft rank or tile reorder] --> B{Valid bounded state?}
 B -- No --> C[Applied arrangement retained]
 B -- Yes --> D[Remaining-symbol factorial digits]
 D --> E[Rank and inversion count]
 E --> F[Inverse unranking]
 F --> G[Draft map and order]
 G --> H[Apply distinct snapshot]
 H --> I[Applied map, rank and contribution table]
 I --> J[Undo or reset]
```

## Run and verify
Serve static site directory over HTTP; runtime has no dependencies. Node24 npm test enumerates all720 permutations independently with six nested loops and uniqueness filtering, compares each rank/unrank, inversion digits and all8640 adjacent move operations, and tests bounds, dense arrays, invalid input and immutable history. Hosted browser checks actual ribbon path/target attributes, tile labels, exact rank and inverse receipts, row contribution, native reorder and rank input, invalid draft, keyboard/touch, narrow viewports and custom404. The verified results are recorded below.

## Sources and limits
UC San Diego [Ranking and Unranking lecture](https://mathweb.ucsd.edu/~gptesler/184a/slides/rank_17-handout.pdf) supplies general lexicographic ranking mathematical context. No copied lecture examples, illustrations, code or prose. All six symbolic tiles, examples, artwork and fixtures are original. NASA Space Apps Create Your Own Challenge is broad independent educational inspiration only, not official participation or affiliation. No real rankings, sorting personal records, security, prediction, random selection, external runtime, stored data or audio.

See [security](SECURITY.md), [contributing](CONTRIBUTING.md), [support](SUPPORT.md) and [notice](NOTICE.md). Public source availability does not grant a distribution license.

## Verified deployment — 29 December 2026

The exact initial source commit `ae88b9ae05e1b0b786f9c236fe3e44f0583c65e9` passed [Pages build and browser verification](https://github.com/brajesh31-dev/permutation-rank-register/actions/runs/52524121462) and [CodeQL](https://github.com/brajesh31-dev/permutation-rank-register/actions/runs/52524121451). The independent insertion-generated oracle additionally verified all 720 permutations and 8,640 adjacent operations with 20,160 comparisons. On the live site, moving B earlier changed the draft rank to 120, changed its SVG endpoint from x=90 to x=30, and left applied rank 0 until Apply. Undo restored rank 0; rank 719 reversed the order with 15 inversions, invalid rank 720 blocked Apply, rank 360 yielded D A B C E F, and Reset restored rank 0 and empty history. See [testing evidence](docs/TESTING.md).
