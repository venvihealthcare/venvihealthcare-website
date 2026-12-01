import type { SitePack } from "./types";

export const wideRoom: SitePack = {
  "label": "Venvi",
  "previewColor": "#04341d",
  "colors": [
    "#04341d",
    "#f7f9f2",
    "#c8c912",
    "#e3edd3"
  ],
  "colorTokens": {
    "primary": "#13693b",
    "primaryForeground": "#ffffff",
    "background": "#f7f9f2",
    "foreground": "#04341d",
    "secondary": "#e3edd3",
    "secondaryForeground": "#04341d",
    "accent": "#c8c912",
    "accentForeground": "#04341d",
    "muted": "#edf2e4",
    "mutedForeground": "color-mix(in srgb, #04341d 65%, transparent)",
    "card": "#ffffff",
    "cardForeground": "#04341d",
    "popover": "#ffffff",
    "popoverForeground": "#04341d",
    "destructive": "oklch(0.577 0.245 27.325)",
    "destructiveForeground": "#ffffff",
    "border": "color-mix(in srgb, #04341d 16%, transparent)",
    "input": "color-mix(in srgb, #04341d 26%, transparent)",
    "ring": "#13693b"
  },
  "font": {
    "heading": { "family": "Apfel Grotezk", "url": null },
    "body": { "family": "Apfel Grotezk", "url": null }
  },
  "typeset": {
    "name": "apfel-grotezk",
    "category": "sans-serif",
    "basePx": 16,
    "maxPageWidth": "1440px",
    "roles": {
      "heading": { "family": "Apfel Grotezk", "url": null, "weight": 400, "lineHeight": "1.04em", "letterSpacing": "-0.03em", "textTransform": "none" },
      "body": { "family": "Apfel Grotezk", "url": null, "weight": 400, "lineHeight": "1.45em", "letterSpacing": "0em", "textTransform": "none" },
      "meta": { "family": "Apfel Grotezk", "url": null, "weight": 400, "lineHeight": "1.3em", "letterSpacing": "0.08em", "textTransform": "uppercase" }
    },
    "scale": {
      "heading1": 5.4,
      "heading2": 3.8,
      "heading3": 2.3,
      "heading4": 1.6,
      "largeText": 1.4,
      "smallText": 0.88
    }
  },
  "corners": "soft",
};

export default wideRoom;
