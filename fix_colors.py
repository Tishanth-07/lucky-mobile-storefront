import os
import re

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
        
    new_content = content
    
    # Simple direct mappings
    new_content = new_content.replace('bg-lm-cream', 'bg-lm-bg')
    new_content = new_content.replace('text-lm-cream', 'text-lm-white')
    new_content = new_content.replace('bg-lm-orange', 'bg-lm-accent')
    new_content = new_content.replace('border-lm-orange', 'border-lm-accent')
    
    # Never hover to orange
    new_content = new_content.replace('hover:text-lm-orange', 'hover:text-lm-ink')
    new_content = new_content.replace('hover:border-lm-orange', 'hover:border-lm-ink')
    new_content = new_content.replace('hover:text-lm-accent', 'hover:text-lm-ink')
    
    # Overlines and miscellaneous orange text should become muted
    new_content = new_content.replace('text-lm-orange', 'text-lm-muted')
    
    # Hover states backgrounds
    new_content = new_content.replace('hover:bg-lm-surface', 'hover:bg-lm-surface')
    
    # specific fixes for BrandStrip and CategoryGrid since the prompt specified the hover should just be ink and text-white:
    # "HOVER STATE (Framer Motion whileHover): background: #0E0E0E (ink) title: #FFFFFF"
    
    if new_content != content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {filepath}")

for root, _, files in os.walk('src'):
    for f in files:
        if f.endswith('.tsx') or f.endswith('.ts'):
            process_file(os.path.join(root, f))
