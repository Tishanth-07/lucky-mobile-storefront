import re
with open('src/data/products.ts', 'r', encoding='utf-8') as f:
    text = f.read()

replacements = [
    (r"image: '/products/iphone17promax\.webp'", "image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&q=90'"),
    (r"images: \['/products/iphone17promax\.webp', '/products/iphone17promax-2\.webp'\]", "images: ['https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&q=90', 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800&q=90']"),
    (r"image: '/products/iphone17pro\.webp'", "image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=90'"),
    (r"images: \['/products/iphone17pro\.webp'\]", "images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=90']"),
    (r"image: '/products/iphone17\.webp'", "image: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=800&q=90'"),
    (r"images: \['/products/iphone17\.webp'\]", "images: ['https://images.unsplash.com/photo-1580910051074-3eb694886505?w=800&q=90']"),
    (r"image: '/products/s26ultra\.webp'", "image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&q=90'"),
    (r"images: \['/products/s26ultra\.webp'\]", "images: ['https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&q=90']"),
    (r"image: '/products/s25ultra\.webp'", "image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=90'"),
    (r"images: \['/products/s25ultra\.webp'\]", "images: ['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=90']"),
    (r"image: '/products/a56\.webp'", "image: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=800&q=90'"),
    (r"images: \['/products/a56\.webp'\]", "images: ['https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=800&q=90']"),
    (r"image: '/products/a17\.webp'", "image: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=800&q=90'"),
    (r"images: \['/products/a17\.webp'\]", "images: ['https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=800&q=90']"),
    (r"image: '/products/redminote14pro\.webp'", "image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=90'"),
    (r"images: \['/products/redminote14pro\.webp'\]", "images: ['https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=90']"),
    (r"image: '/products/airpodspro\.webp'", "image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=90'"),
    (r"images: \['/products/airpodspro\.webp'\]", "images: ['https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=90']"),
    (r"image: '/products/galaxywatch7\.webp'", "image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=90'"),
    (r"images: \['/products/galaxywatch7\.webp'\]", "images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=90']"),
    (r"image: '/products/iphone17air\.webp'", "image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=90'"),
    (r"images: \['/products/iphone17air\.webp'\]", "images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=90']"),
    (r"image: '/products/xiaomi15pro\.webp'", "image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=90'"),
    (r"images: \['/products/xiaomi15pro\.webp'\]", "images: ['https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=90']"),
    (r"image: '/products/redmia5\.webp'", "image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=90'"),
    (r"images: \['/products/redmia5\.webp'\]", "images: ['https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=90']"),
    (r"image: '/products/jblflip6\.webp'", "image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=90'"),
    (r"images: \['/products/jblflip6\.webp'\]", "images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=90']"),
]
for search, replace in replacements:
    text = re.sub(search, replace, text)

with open('src/data/products.ts', 'w', encoding='utf-8') as f:
    f.write(text)
print('Updated products.ts')
