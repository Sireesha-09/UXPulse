import sys
import os
import json
from datetime import datetime, timezone


def build_suggestions(clutter_density, contrast_score, layout_balance, font_readability, nav_complexity):
    """Generate diagnostic recommendations calibrated to measured visual telemetry."""
    suggestions = []

    if clutter_density > 50:
        suggestions.append(
            f"High visual clutter detected ({clutter_density}%). Apply progressive disclosure (tabs, accordions, or collapsible filter drawers) to reduce cognitive overload."
        )
    elif clutter_density > 38:
        suggestions.append(
            f"Moderate visual density ({clutter_density}%). Increase whitespace around dense cards and group secondary controls."
        )
    elif clutter_density < 18:
        suggestions.append(
            f"Very low element density ({clutter_density}%). Layout is spacious; verify key predictive KPIs are visible without extra clicks."
        )
    else:
        suggestions.append(
            f"Optimal visual density ({clutter_density}%). Balance between interactive widgets and whitespace supports fast scanning."
        )

    if contrast_score < 60:
        suggestions.append(
            f"Low luminance contrast detected ({contrast_score}%). Adjust foreground text and chart series to satisfy WCAG 2.1 AA (4.5:1 normal text, 3:1 large graphics)."
        )
    elif contrast_score < 75:
        suggestions.append(
            f"Moderate contrast ({contrast_score}%). Strengthen contrast on muted captions, table headers, and secondary axis labels."
        )
    else:
        suggestions.append(
            f"Strong luminance contrast ({contrast_score}%). Primary charts and typographic labels remain legible across surfaces."
        )

    if layout_balance < 60:
        suggestions.append(
            f"Layout asymmetry detected ({layout_balance}% balance). Visual weight is concentrated on one side; redistribute widgets across grid columns."
        )
    else:
        suggestions.append(
            f"Balanced structural weight ({layout_balance}%). Visual elements are well-distributed across horizontal and vertical regions."
        )

    if font_readability < 70:
        suggestions.append(
            f"Typography legibility constraint ({font_readability}%). Use clean sans-serif fonts (>= 12px) with higher foreground contrast and line height."
        )
    else:
        suggestions.append(
            f"Readable typography profile ({font_readability}%). Text contrast and spacing support rapid data scanning."
        )

    if nav_complexity > 52:
        suggestions.append(
            f"Dense navigation region ({nav_complexity}%). Consolidate header/sidebar links into clearer groups (ideally <= 7 top-level items)."
        )
    else:
        suggestions.append(
            f"Streamlined navigation density ({nav_complexity}%). Top and side navigation regions remain uncluttered."
        )

    return suggestions


def main():
    if len(sys.argv) < 2:
        print(json.dumps({"error": "No image path provided"}))
        sys.exit(1)

    image_path = sys.argv[1]
    if not os.path.exists(image_path):
        print(json.dumps({"error": f"Image file not found: {image_path}"}))
        sys.exit(1)

    try:
        from PIL import Image
        import numpy as np

        img = Image.open(image_path).convert("L")
        pixels = np.array(img, dtype=np.float32)
        height, width = pixels.shape

        # Downscale huge screenshots slightly for fast, consistent edge measurement
        max_dim = max(width, height)
        if max_dim > 1600:
            scale = 1600.0 / max_dim
            img_resized = img.resize((max(1, int(width * scale)), max(1, int(height * scale))), Image.Resampling.BILINEAR)
            pixels = np.array(img_resized, dtype=np.float32)
            height, width = pixels.shape

        # 1. Edge Clutter Density (float32 prevents uint8 underflow wrap-around)
        diff_x = np.abs(pixels[:, :-1] - pixels[:, 1:])
        diff_y = np.abs(pixels[:-1, :] - pixels[1:, :])
        edge_pct = 0.5 * (float(np.mean(diff_x > 15.0)) + float(np.mean(diff_y > 15.0))) * 100.0

        # Spatial block occupancy across a 16x16 grid
        bh = max(1, height // 16)
        bw = max(1, width // 16)
        busy_blocks = 0
        total_blocks = 0
        for r in range(0, height - bh + 1, bh):
            for c in range(0, width - bw + 1, bw):
                blk = pixels[r : r + bh, c : c + bw]
                total_blocks += 1
                if float(np.std(blk)) > 12.0:
                    busy_blocks += 1
        occ_pct = (busy_blocks / max(1, total_blocks)) * 100.0

        clutter_density = min(95, max(8, int(round(edge_pct * 1.8 + occ_pct * 0.35))))

        # 2. Contrast Score: blend RMS luminance std and effective p95-p5 dynamic range
        rms_contrast = float(np.std(pixels))
        p95 = float(np.percentile(pixels, 95))
        p5 = float(np.percentile(pixels, 5))
        rms_norm = min(100.0, (rms_contrast / 90.0) * 100.0)
        dr_norm = min(100.0, ((p95 - p5) / 215.0) * 100.0)
        contrast_score = min(98, max(20, int(round(0.55 * rms_norm + 0.45 * dr_norm))))

        # 3. Structural Layout Balance: horizontal (left/right) and vertical (top/bottom) edge distribution
        half_w = max(1, width // 2)
        half_h = max(1, height // 2)
        left_edge = float(np.mean(diff_x[:, :half_w] > 15.0)) * 100.0
        right_edge = float(np.mean(diff_x[:, half_w:] > 15.0)) * 100.0
        top_edge_half = float(np.mean(diff_y[:half_h, :] > 15.0)) * 100.0
        bot_edge_half = float(np.mean(diff_y[half_h:, :] > 15.0)) * 100.0

        lr_ratio_diff = abs(left_edge - right_edge) / max(1.0, left_edge + right_edge)
        tb_ratio_diff = abs(top_edge_half - bot_edge_half) / max(1.0, top_edge_half + bot_edge_half)
        asymmetry_penalty = (lr_ratio_diff * 0.65 + tb_ratio_diff * 0.35) * 100.0
        layout_balance = min(100, max(20, int(round(100.0 - asymmetry_penalty * 0.75))))

        # 4. Font Readability: driven by adequate luminance contrast and low visual clutter
        font_readability = min(
            96,
            max(35, int(round(contrast_score * 0.55 + (100 - clutter_density) * 0.45))),
        )

        # 5. Navigation Complexity: measured from top header band (14%) and left sidebar band (20%)
        top_band_h = max(1, int(height * 0.14))
        left_band_w = max(1, int(width * 0.20))
        top_nav_edge = float(np.mean(diff_x[:top_band_h, :] > 15.0)) * 100.0
        left_nav_edge = float(np.mean(diff_y[:, :left_band_w] > 15.0)) * 100.0
        nav_band_activity = max(top_nav_edge, left_nav_edge) * 0.65 + (top_nav_edge + left_nav_edge) * 0.5 * 0.35
        nav_complexity = min(92, max(12, int(round(nav_band_activity * 2.8 + clutter_density * 0.2))))

    except Exception as exc:
        print(json.dumps({"error": f"Image analysis failed: {str(exc)}"}))
        sys.exit(1)

    suggestions = build_suggestions(
        clutter_density, contrast_score, layout_balance, font_readability, nav_complexity
    )

    analyzed_at = sys.argv[2] if len(sys.argv) > 2 and sys.argv[2] else datetime.now(timezone.utc).isoformat()

    output_data = {
        "clutterDensity": clutter_density,
        "contrastScore": contrast_score,
        "layoutBalance": layout_balance,
        "fontReadability": font_readability,
        "navigationComplexity": nav_complexity,
        "suggestions": suggestions,
        "analyzedAt": analyzed_at,
    }

    print(json.dumps(output_data))


if __name__ == "__main__":
    main()
