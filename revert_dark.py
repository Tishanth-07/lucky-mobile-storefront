import sys
import re

file_path = r'src/components/home/HeroSection.tsx'
with open(file_path, 'r', encoding='utf-8') as f:
    text = f.read()

# ADD CONSTANTS
const_str = """
const DARK_MIDNIGHT      = '#0D0D1A'
const DARK_MIDNIGHT_2    = '#1A1A32'
const DARK_WHITE         = '#FFF8EE'
const DARK_WHITE_55      = 'rgba(255,248,238,0.55)'
const DARK_WHITE_30      = 'rgba(255,248,238,0.30)'
const DARK_WHITE_10      = 'rgba(255,248,238,0.10)'
const DARK_WHITE_07      = 'rgba(255,248,238,0.07)'
"""

if "const DARK_MIDNIGHT" not in text:
    text = text.replace("const WARM_WHITE_07 = 'rgba(13,13,26,0.04)'", "const WARM_WHITE_07 = 'rgba(13,13,26,0.04)'\n" + const_str)


# 1. FIX SLIDES ARRAY
slide_data_start = text.find("const slides = [")
slide_data_end = text.find("const miniBanners = [")

sub_text = text[slide_data_start:slide_data_end]

sub_text = sub_text.replace("layout: 'image-left' as const,\n    bg: '#FFFFFF',", "layout: 'image-left' as const,\n    bg: `linear-gradient(135deg, ${DARK_MIDNIGHT} 0%, ${DARK_MIDNIGHT_2} 60%, #12102A 100%)`,")
sub_text = sub_text.replace("layout: 'center-split' as const,\n    bg: '#FFFFFF',", "layout: 'center-split' as const,\n    bg: `linear-gradient(135deg, ${DARK_MIDNIGHT} 0%, #1E1520 60%, ${DARK_MIDNIGHT_2} 100%)`,")
sub_text = sub_text.replace("layout: 'image-right' as const,\n    bg: '#F7F7F9',", "layout: 'image-right' as const,\n    bg: `linear-gradient(135deg, ${DARK_MIDNIGHT_2} 0%, ${DARK_MIDNIGHT} 60%, #141428 100%)`,")
sub_text = sub_text.replace("layout: 'full-bg' as const,\n    bg: '#FFFFFF',", "layout: 'full-bg' as const,\n    bg: `linear-gradient(135deg, #0A0A18 0%, ${DARK_MIDNIGHT_2} 50%, ${DARK_MIDNIGHT} 100%)`,")

sub_text = sub_text.replace("textColor: '#0D0D1A'", "textColor: DARK_WHITE")
sub_text = sub_text.replace("subColor: WARM_WHITE_55", "subColor: DARK_WHITE_55")

text = text[:slide_data_start] + sub_text + text[slide_data_end:]


# 2. FIX SLIDE UI CONTROLS (Arrows, Box, Wishlist, Counter)
ui_start = text.find("<div style={{\n            position: 'relative', width: '100%', aspectRatio:")
ui_end = text.find("/* ── MINI BANNERS ─────────────────────────────────── */")

sub_text = text[ui_start:ui_end]

# Slide box boundary
sub_text = sub_text.replace("border: '1.5px solid #E8E8EE',\n            boxShadow: `0 4px 24px rgba(0,0,0,0.08), 0 0 0 1px rgba(232,147,26,0.10)`", "border: '1.5px solid rgba(232,147,26,0.18)',\n            boxShadow: `0 8px 48px rgba(0,0,0,0.6), 0 0 0 1px rgba(232,147,26,0.06)`")

# Wishlist
sub_text = sub_text.replace("background: 'rgba(255,255,255,0.95)',\n              border: '1px solid #E8E8EE',\n              boxShadow", "background: 'rgba(255,248,238,0.10)',\n              backdropFilter: 'blur(8px)',\n              WebkitBackdropFilter: 'blur(8px)',\n              border: '1px solid rgba(232,147,26,0.35)',\n              boxShadow")
sub_text = sub_text.replace("color={wishlist.includes(slide.id) ? '#EF4444' : '#9090A0'}", "color={wishlist.includes(slide.id) ? '#EF4444' : DARK_WHITE}")

# Arrows
sub_text = sub_text.replace("background: 'rgba(255,255,255,0.96)',\n                border: '1.5px solid #E8E8EE',\n                boxShadow: '0 2px 12px rgba(0,0,0,0.10)',", "background: 'rgba(255,248,238,0.10)',\n                backdropFilter: 'blur(10px)',\n                WebkitBackdropFilter: 'blur(10px)',\n                border: '1.5px solid rgba(232,147,26,0.30)',\n                boxShadow: '0 2px 16px rgba(0,0,0,0.40)',")
sub_text = sub_text.replace("color={'#0D0D1A'}", "color={DARK_WHITE}")

# Dots
sub_text = sub_text.replace("background: 'rgba(13,13,26,0.15)'", "background: 'rgba(255,248,238,0.20)'")

# Counter
sub_text = sub_text.replace("background: 'rgba(255,255,255,0.96)',\n            border: '1px solid #E8E8EE',\n            borderRadius", "background: 'rgba(255,248,238,0.10)',\n            backdropFilter: 'blur(8px)',\n            WebkitBackdropFilter: 'blur(8px)',\n            border: '1px solid rgba(232,147,26,0.25)',\n            borderRadius")
sub_text = sub_text.replace("color: '#0D0D1A'", "color: DARK_WHITE")
sub_text = sub_text.replace("color: 'rgba(13,13,26,0.30)'", "color: DARK_WHITE_30")

text = text[:ui_start] + sub_text + text[ui_end:]


# 3. FIX SHARED SUB-COMPONENTS & LAYOUT BLOCKS
shared_start = text.find("/* ═══════════════════════════════════════════════════════\n   SHARED SUB-COMPONENTS")
sub_text = text[shared_start:]

# Global inner colors
sub_text = sub_text.replace("color: '#0D0D1A'", "color: DARK_WHITE")
sub_text = sub_text.replace("color: '#4A4A5A'", "color: DARK_WHITE_55")
sub_text = sub_text.replace("color: '#9090A0'", "color: DARK_WHITE_30")
sub_text = sub_text.replace("color: 'rgba(13,13,26,0.55)'", "color: DARK_WHITE_55")
sub_text = sub_text.replace("color: 'rgba(13,13,26,0.30)'", "color: DARK_WHITE_30")

# Note: Any previously missed instances:
sub_text = sub_text.replace("color: WARM_WHITE,", "color: DARK_WHITE,")
sub_text = sub_text.replace("color: WARM_WHITE_55", "color: DARK_WHITE_55")
sub_text = sub_text.replace("color: WARM_WHITE_30", "color: DARK_WHITE_30")

# SpecPills / Eyebrow tags bg
sub_text = sub_text.replace("background: '#FFF4E0',\n      border: '1px solid #F5C978'", "background: `${ACCENT}14`,\n      border: `1px solid ${ACCENT}28`")
sub_text = sub_text.replace("background: '#FFF4E0', border: '1px solid #F5C978'", "background: `${ACCENT}12`, border: `1px solid ${ACCENT}22`")
sub_text = sub_text.replace("background: '#EEEEEF', overflow: 'hidden'", "background: 'rgba(255,248,238,0.10)', overflow: 'hidden'")

# Secondary CTA
sub_text = sub_text.replace("background: '#FFFFFF',\n        color: DARK_WHITE,\n        fontFamily", "background: DARK_WHITE_10,\n        color: DARK_WHITE,\n        fontFamily")
sub_text = sub_text.replace("border: '1.5px solid #CFCFDB'", "border: `1.5px solid rgba(232,147,26,0.30)`")


# StatGrid
sub_text = sub_text.replace("background: '#F7F7F9',\n          border: '1px solid #E8E8EE'", "background: DARK_WHITE_07,\n          border: `1px solid ${ACCENT}18`")

# Layout 1
sub_text = sub_text.replace("background: 'radial-gradient(circle, rgba(232,147,26,0.10) 0%, transparent 70%)'", "background: `radial-gradient(circle, ${ACCENT}18 0%, transparent 70%)`")
sub_text = sub_text.replace("background: '#FFFFFF', border: '1px solid #E8E8EE'", "background: DARK_MIDNIGHT_2, border: `1px solid ${ACCENT}30`")

# Layout 2
sub_text = sub_text.replace("background: 'rgba(255,255,255,0.96)', border: '1px solid #E8E8EE'", "background: `${DARK_MIDNIGHT_2}F0`,\n          backdropFilter: 'blur(10px)',\n          WebkitBackdropFilter: 'blur(10px)',\n          border: `1px solid ${ACCENT}20`")
sub_text = sub_text.replace("background: 'rgba(247,247,249,0.96)',\n        borderLeft: '1px solid #E8E8EE', borderRight: '1px solid #E8E8EE'", "background: `${DARK_MIDNIGHT}CC`,\n        backdropFilter: 'blur(16px)',\n        WebkitBackdropFilter: 'blur(16px)',\n        borderLeft: `1px solid ${ACCENT}18`, borderRight: `1px solid ${ACCENT}18`")

# Layout 3
sub_text = sub_text.replace("background: 'radial-gradient(circle, rgba(232,147,26,0.08) 0%, transparent 70%)'", "background: `radial-gradient(circle, ${ACCENT}16 0%, transparent 70%)`")
sub_text = sub_text.replace("background: 'rgba(255,255,255,0.97)', border: '1px solid #E8E8EE',\n          borderRadius: 14, padding: '10px 14px',\n          boxShadow: '0 4px 18px rgba(0,0,0,0.08)'", "background: `${DARK_MIDNIGHT_2}F0`,\n          backdropFilter: 'blur(14px)',\n          WebkitBackdropFilter: 'blur(14px)',\n          border: `1.5px solid ${ACCENT}28`,\n          borderRadius: 14, padding: '10px 14px',\n          boxShadow: '0 4px 18px rgba(0,0,0,0.50)'")

# Layout 4
sub_text = sub_text.replace("linear-gradient(90deg, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.92) 40%, rgba(255,255,255,0.60) 65%, rgba(255,255,255,0.05) 100%)", "linear-gradient(90deg, rgba(13,13,26,0.97) 0%, rgba(13,13,26,0.85) 40%, rgba(13,13,26,0.42) 65%, rgba(13,13,26,0.10) 100%)")
sub_text = sub_text.replace("background: '#FFF4E0', border: '1px solid #F5C978'", "background: `${ACCENT}18`, border: `1.5px solid ${ACCENT}40`")

# Right inner stat grid for L4
sub_text = sub_text.replace("background: 'rgba(255,255,255,0.94)',\n              border: '1px solid #E8E8EE'", "background: `${DARK_MIDNIGHT_2}CC`,\n              backdropFilter: 'blur(10px)',\n              WebkitBackdropFilter: 'blur(10px)',\n              border: `1px solid ${ACCENT}25`")
# Glass info card for L4
sub_text = sub_text.replace("background: 'rgba(255,255,255,0.96)',\n          border: '1px solid #E8E8EE'", "background: `${DARK_MIDNIGHT_2}CC`,\n          backdropFilter: 'blur(16px)',\n          WebkitBackdropFilter: 'blur(16px)',\n          border: `1px solid ${ACCENT}28`")
# Right inner trust strip wrapper L4
sub_text = sub_text.replace("background: 'rgba(255,255,255,0.94)',\n            border: '1px solid #E8E8EE',", "background: `${DARK_MIDNIGHT_2}90`,\n            backdropFilter: 'blur(8px)',\n            WebkitBackdropFilter: 'blur(8px)',\n            border: `1px solid ${ACCENT}22`,")


# Fix CTARow Buy Now text (back to dark)
sub_text = sub_text.replace("background: ACCENT, color: DARK_WHITE,", "background: ACCENT, color: DARK_MIDNIGHT,")
sub_text = sub_text.replace("background: ACCENT, color: DARK_WHITE,\n          fontFamily", "background: ACCENT, color: DARK_MIDNIGHT,\n          fontFamily")

text = text[:shared_start] + sub_text

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(text)

print('Success')
