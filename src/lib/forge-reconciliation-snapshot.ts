// Aggregate-only private-preview audit snapshot, 2026-12-01. No source content or candidate identifiers.
export const reconciliationSnapshot={
  "asOf": "2026-12-01",
  "season15": {
    "patch": "3.2.4",
    "build": 74043,
    "observations": 4,
    "publishable": 0,
    "rows": [
      {
        "kind": "aspect",
        "candidates": 385,
        "singleReference": 284,
        "ambiguous": 46,
        "unmatched": 55
      },
      {
        "kind": "gear_item_reference",
        "candidates": 12,
        "singleReference": 8,
        "ambiguous": 0,
        "unmatched": 4
      },
      {
        "kind": "gear_slot",
        "candidates": 12,
        "singleReference": 0,
        "ambiguous": 0,
        "unmatched": 12
      },
      {
        "kind": "glyph",
        "candidates": 107,
        "singleReference": 0,
        "ambiguous": 0,
        "unmatched": 107
      },
      {
        "kind": "paragon_board",
        "candidates": 61,
        "singleReference": 0,
        "ambiguous": 0,
        "unmatched": 61
      },
      {
        "kind": "rune",
        "candidates": 45,
        "singleReference": 0,
        "ambiguous": 0,
        "unmatched": 45
      },
      {
        "kind": "skill_unclassified",
        "candidates": 456,
        "singleReference": 109,
        "ambiguous": 0,
        "unmatched": 347
      },
      {
        "kind": "temper_manual",
        "candidates": 157,
        "singleReference": 0,
        "ambiguous": 0,
        "unmatched": 157
      },
      {
        "kind": "unique",
        "candidates": 160,
        "singleReference": 149,
        "ambiguous": 0,
        "unmatched": 11
      },
      {
        "kind": "unique_variant",
        "candidates": 566,
        "singleReference": 522,
        "ambiguous": 0,
        "unmatched": 44
      }
    ]
  },
  "season16": {
    "patch": "3.3.0",
    "releaseBuild": 74415,
    "scheduledStart": "2026-12-01T17:30:00Z",
    "indexedReferences": 0,
    "publishable": 0
  },
  "boots": {
    "legacy": 93,
    "singleReference": 85,
    "conflicts": 77,
    "agreement": 8,
    "unmatched": 8
  }
} as const;
export const reconciliationTotals=()=>reconciliationSnapshot.season15.rows.reduce((a,r)=>({candidates:a.candidates+r.candidates,singleReference:a.singleReference+r.singleReference,ambiguous:a.ambiguous+r.ambiguous,unmatched:a.unmatched+r.unmatched}),{candidates:0,singleReference:0,ambiguous:0,unmatched:0});
