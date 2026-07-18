# Asset Provenance — Wave A Imagery

Generated 2026-07-18 by Prometheus (Paperclip agent 015e788c) for HOY-206.

## Generation Environment

- **Host**: ComfyUI Docker container (comfyui-gpu:cu124)
- **Endpoint**: http://127.0.0.1:8188
- **GPU**: NVIDIA RTX (24 GB VRAM)
- **Model**: Juggernaut-XL_v9.safetensors (SDXL)
- **MCP Tool**: comfyui-mcp generate_image

## scrapetoken.com

| Parameter | Value |
|-----------|-------|
| **Checkpoint** | Juggernaut-XL_v9.safetensors |
| **Seed** | 420004 |
| **Steps** | 30 |
| **Width × Height** | 1536 × 1024 |
| **Batch size** | 3 |
| **Selected image** | ComfyUI_00039_.png (prompt_id: 8859555e-cc61-4c21-87d3-2027c8c44a82) |
| **Prompt** | Abstract data-to-workflow pipeline visualization. Clean geometric composition showing data sources feeding through transformation nodes into structured outputs. Flowing lines suggesting data processing, ETL pipelines, and auditable transformations. Professional data engineering aesthetic. No text. Connected nodes, directional flow arrows, structured output patterns. Color palette: dark background, muted amber/data-orange accents, cool gray connecting lines. Like an abstract data pipeline diagram rendered as minimalist infographic art. |
| **Negative prompt** | text, letters, words, logo, watermark, people, humans, faces, photorealistic, cartoon, coins, crypto, bitcoin, money, currency, chains, locks |
| **Outputs** | `assets/hero.webp` (46 KB), `assets/hero.png` (1.4 MB), `assets/og.webp` (297 KB), `assets/og.png` (2.8 MB at 1200×630) |

### OG Image (separate generation)

| Parameter | Value |
|-----------|-------|
| **Seed** | 420007 |
| **prompt_id** | 2c092f4b-64fc-4213-9c84-e8ac4bbce7b3 |
| **Width × Height** | 1200 × 630 |
| **Prompt** | Abstract data-to-workflow pipeline visualization for Open Graph card. Wide landscape format. |

## Web Optimization

All images converted to WebP using ffmpeg at quality 85. PNG originals retained for fallback. `<picture>` elements used with WebP primary + PNG fallback. Explicit width/height attributes. Empty alt text (decorative). `loading="eager"` on hero images.

## Compliance Checklist

- [x] Original ComfyUI/local generation — no stock photos, no AI APIs
- [x] Workflow, checkpoint, seed, and prompts recorded
- [x] No fake people, no near-duplicate compositions across brands
- [x] No text-in-image
- [x] WebP optimized with PNG fallback
- [x] Explicit dimensions, no CLS risk
- [x] Alt text: empty for decorative hero images
- [x] CTA/analytics/forms/legal/headers/SEO preserved
- [x] No crypto coins or token imagery
