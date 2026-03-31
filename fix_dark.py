import sys
import re

file_path = r'src/components/home/HeroSection.tsx'
with open(file_path, 'r', encoding='utf-8') as f:
    lines = f.readlines()

def get_block(start_str, end_str=None):
    start_idx = -1
    for i, l in enumerate(lines):
        if start_str in l:
            start_idx = i
            break
    if end_str is None:
        return start_idx, len(lines)
    end_idx = -1
    for i in range(start_idx, len(lines)):
        if end_str in lines[i]:
            end_idx = i
            break
    return start_idx, end_idx

# 1. Slider UI block: From return ( right after function HeroSection ) -> to MINI BANNERS
hs_start, ui_end = get_block("export default function HeroSection() {", "/* ── MINI BANNERS ─────────────────────────────────── */")

print("Processing Slider UI from", hs_start, "to", ui_end)

if hs_start != -1 and ui_end != -1:
    ui_text = "".join(lines[hs_start:ui_end])
    
    # Box shadow/border
    ui_text = ui_text.replace("border: '1.5px solid #E8E8EE',", "border: '1.5px solid rgba(232,147,26,0.18)',")
    ui_text = ui_text.replace("boxShadow: `0 4px 24px rgba(0,0,0,0.08), 0 0 0 1px rgba(232,147,26,0.10)`", "boxShadow: `0 8px 48px rgba(0,0,0,0.6), 0 0 0 1px rgba(232,147,26,0.06)`")
    
    # Wishlist
    ui_text = ui_text.replace("background: 'rgba(255,255,255,0.95)',\n              border: '1px solid #E8E8EE',\n              boxShadow", "background: 'rgba(255,248,238,0.10)',\n              backdropFilter: 'blur(8px)',\n              WebkitBackdropFilter: 'blur(8px)',\n              border: '1px solid rgba(232,147,26,0.35)',\n              boxShadow")
    ui_text = ui_text.replace("color={wishlist.includes(slide.id) ? '#EF4444' : '#9090A0'}", "color={wishlist.includes(slide.id) ? '#EF4444' : DARK_WHITE}")
    
    # Arrows
    ui_text = ui_text.replace("background: 'rgba(255,255,255,0.96)',\n                border: '1.5px solid #E8E8EE',\n                boxShadow: '0 2px 12px rgba(0,0,0,0.10)',", "background: 'rgba(255,248,238,0.10)',\n                backdropFilter: 'blur(10px)',\n                WebkitBackdropFilter: 'blur(10px)',\n                border: '1.5px solid rgba(232,147,26,0.30)',\n                boxShadow: '0 2px 16px rgba(0,0,0,0.40)',")
    ui_text = ui_text.replace("color={'#0D0D1A'}", "color={DARK_WHITE}")
    
    # Dots
    ui_text = ui_text.replace("background: 'rgba(13,13,26,0.15)',", "background: 'rgba(255,248,238,0.20)',")
    
    # Counter
    ui_text = ui_text.replace("background: 'rgba(255,255,255,0.96)',\n            border: '1px solid #E8E8EE',\n            borderRadius", "background: 'rgba(255,248,238,0.10)',\n            backdropFilter: 'blur(8px)',\n            WebkitBackdropFilter: 'blur(8px)',\n            border: '1px solid rgba(232,147,26,0.25)',\n            borderRadius")
    ui_text = ui_text.replace("color: '#0D0D1A'", "color: DARK_WHITE")
    ui_text = ui_text.replace("color: 'rgba(13,13,26,0.30)'", "color: DARK_WHITE_30")
    
    lines[hs_start:ui_end] = [ui_text]

# 2. Shared Components and Beyond Block
sc_start, _ = get_block("SHARED SUB-COMPONENTS")
if sc_start != -1:
    # Need to go back a line because of the top border comment
    sc_start = sc_start - 1
    sc_text = "".join(lines[sc_start:])
    
    # Colors
    sc_text = sc_text.replace("color: '#0D0D1A'", "color: DARK_WHITE")
    sc_text = sc_text.replace("color: '#4A4A5A'", "color: DARK_WHITE_55")
    sc_text = sc_text.replace("color: '#9090A0'", "color: DARK_WHITE_30")
    sc_text = sc_text.replace("color: 'rgba(13,13,26,0.55)'", "color: DARK_WHITE_55")
    sc_text = sc_text.replace("color: 'rgba(13,13,26,0.30)'", "color: DARK_WHITE_30")
    sc_text = sc_text.replace("color: '#22C55E'", "color: '#22C55E'") # Just ensures no accidental replacement
    
    sc_text = sc_text.replace("color: DARK_WHITE_55, whiteSpace: 'nowrap',", "color: DARK_WHITE_55, whiteSpace: 'nowrap',")
    sc_text = sc_text.replace("color: DARK_WHITE_30, textDecoration: 'line-through'", "color: DARK_WHITE_30, textDecoration: 'line-through'")

    # Backgrounds and borders
    sc_text = sc_text.replace("background: '#FFF4E0',\n      border: '1px solid #F5C978'", "background: `${ACCENT}14`,\n      border: `1px solid ${ACCENT}28`")
    sc_text = sc_text.replace("background: '#FFF4E0', border: '1px solid #F5C978'", "background: `${ACCENT}12`, border: `1px solid ${ACCENT}22`")
    sc_text = sc_text.replace("background: '#EEEEEF', overflow: 'hidden'", "background: 'rgba(255,248,238,0.10)', overflow: 'hidden'")
    
    # Secondary CTA Button
    sc_text = sc_text.replace("background: '#FFFFFF',\n        color: DARK_WHITE,", "background: DARK_WHITE_10,\n        color: DARK_WHITE,")
    sc_text = sc_text.replace("border: '1.5px solid #CFCFDB',", "border: `1.5px solid rgba(232,147,26,0.30)`,")
    
    # StatGrid
    sc_text = sc_text.replace("background: '#F7F7F9',\n          border: '1px solid #E8E8EE'", "background: DARK_WHITE_07,\n          border: `1px solid ${ACCENT}18`")

    # Layout 1
    sc_text = sc_text.replace("background: 'radial-gradient(circle, rgba(232,147,26,0.10) 0%, transparent 70%)'", "background: `radial-gradient(circle, ${ACCENT}18 0%, transparent 70%)`")
    sc_text = sc_text.replace("background: '#FFFFFF', border: '1px solid #E8E8EE'", "background: DARK_MIDNIGHT_2, border: `1px solid ${ACCENT}30`")

    # Layout 2
    sc_text = sc_text.replace("background: 'rgba(255,255,255,0.96)', border: '1px solid #E8E8EE'", "background: `${DARK_MIDNIGHT_2}F0`,\n          backdropFilter: 'blur(10px)',\n          WebkitBackdropFilter: 'blur(10px)',\n          border: `1px solid ${ACCENT}20`")
    sc_text = sc_text.replace("background: 'rgba(247,247,249,0.96)',\n        borderLeft: '1px solid #E8E8EE', borderRight: '1px solid #E8E8EE'", "background: `${DARK_MIDNIGHT}CC`,\n        backdropFilter: 'blur(16px)',\n        WebkitBackdropFilter: 'blur(16px)',\n        borderLeft: `1px solid ${ACCENT}18`, borderRight: `1px solid ${ACCENT}18`")
    sc_text = sc_text.replace("color: DARK_WHITE,\n            }>\n              Hot Picks", "color: DARK_WHITE,\n            }>\n              Hot Picks") # Wait Hot Picks is inside HeroSection above miniBanners!
    
    sc_text = sc_text.replace("background: '#FFF4E0', border: '1px solid #F5C978'", "background: `${ACCENT}10`, border: `1px solid ${ACCENT}1C`") # Catch-all remainder

    # Layout 3
    sc_text = sc_text.replace("background: 'radial-gradient(circle, rgba(232,147,26,0.08) 0%, transparent 70%)'", "background: `radial-gradient(circle, ${ACCENT}16 0%, transparent 70%)`")
    sc_text = sc_text.replace("background: 'rgba(255,255,255,0.97)', border: '1px solid #E8E8EE',\n          borderRadius: 14, padding: '10px 14px',\n          boxShadow: '0 4px 18px rgba(0,0,0,0.08)'", "background: `${DARK_MIDNIGHT_2}F0`,\n          backdropFilter: 'blur(14px)',\n          WebkitBackdropFilter: 'blur(14px)',\n          border: `1.5px solid ${ACCENT}28`,\n          borderRadius: 14, padding: '10px 14px',\n          boxShadow: '0 4px 18px rgba(0,0,0,0.50)'")

    # Layout 4
    sc_text = sc_text.replace("linear-gradient(90deg, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.92) 40%, rgba(255,255,255,0.60) 65%, rgba(255,255,255,0.05) 100%)", "linear-gradient(90deg, rgba(13,13,26,0.97) 0%, rgba(13,13,26,0.85) 40%, rgba(13,13,26,0.42) 65%, rgba(13,13,26,0.10) 100%)")
    
    # Layout 4 elements
    sc_text = sc_text.replace("background: 'rgba(255,255,255,0.94)',\n              border: '1px solid #E8E8EE'", "background: `${DARK_MIDNIGHT_2}CC`,\n              backdropFilter: 'blur(10px)',\n              WebkitBackdropFilter: 'blur(10px)',\n              border: `1px solid ${ACCENT}25`")
    sc_text = sc_text.replace("background: 'rgba(255,255,255,0.96)',\n          border: '1px solid #E8E8EE'", "background: `${DARK_MIDNIGHT_2}CC`,\n          backdropFilter: 'blur(16px)',\n          WebkitBackdropFilter: 'blur(16px)',\n          border: `1px solid ${ACCENT}28`")
    sc_text = sc_text.replace("background: 'rgba(255,255,255,0.94)',\n            border: '1px solid #E8E8EE',", "background: `${DARK_MIDNIGHT_2}90`,\n            backdropFilter: 'blur(8px)',\n            WebkitBackdropFilter: 'blur(8px)',\n            border: `1px solid ${ACCENT}22`,")

    lines[sc_start:] = [sc_text]

text = "".join(lines)

# One more CTARow target since color: '#0D0D1A' became DARK_WHITE everywhere inside SC.
# This made the primary CTA Button text DARK_WHITE as well. Let's fix it to DARK_MIDNIGHT!
# "background: ACCENT, color: DARK_WHITE"
text = text.replace("background: ACCENT, color: DARK_WHITE", "background: ACCENT, color: DARK_MIDNIGHT")

# Ensure WARM_WHITE and old constants are replaced if missed
text = text.replace("color: WARM_WHITE,", "color: DARK_WHITE,")
text = text.replace("color: WARM_WHITE_55", "color: DARK_WHITE_55")

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(text)

print("Replacement complete")
