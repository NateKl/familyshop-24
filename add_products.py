#!/usr/bin/env python3
import json
import re

# Lade bestehende Datei
with open('/data/.openclaw/workspace/familyshop-24/scraped_products.json', 'r') as f:
    data = json.load(f)

# Bereits vorhandene ASINs
existing_asins = {p['asin'] for p in data['products']}
print(f"Vorhandene Produkte: {len(data['products'])}")
print(f"Vorhandene ASINs: {len(existing_asins)}")

# Neue Produkte (91-100)
new_products = [
    {
        "id": 91,
        "asin": "B0FYPPKQT2",
        "title": "Generisch Baby Bodysuit for Pregnancy Proclamation, Baby 2026 Coming Soon Romper",
        "price": "€16.90",
        "url": "https://www.amazon.de/dp/B0FYPPKQT2",
        "description": "Surprise your loved ones with this cute 'Baby 2026 Coming Soon' bodysuit. The perfect way to announce pregnancy in a loving and creative way. Whether as a gift for the expectant dad, grandparents or as a highlight for an emotional photo shoot.",
        "bullet_points": [
            "Special Pregnancy Announcement - Perfect for surprising family and friends with the big message",
            "Skin-friendly quality - Made of 100% cotton, soft and breathable for maximum comfort",
            "Made in Germany - High-quality finish with love and care",
            "Emotional & Memorable - Ideal for photo shoots and social media",
            "Various sizes available - From newborn to 12 months"
        ],
        "category": "Baby Bodysuits",
        "availability": "In stock",
        "delivery": "€4.50 delivery 30 April - 2 May",
        "features": {
            "colour": "White",
            "material": "100% Cotton",
            "care_instructions": "Machine Wash",
            "country_of_origin": "Germany",
            "closure_type": "Pull On",
            "sleeve_type": "Long Sleeve"
        },
        "seller": "Familyshop-24de"
    },
    {
        "id": 92,
        "asin": "B0FYPSL8X1",
        "title": "Generisch Personalised Baby Bodysuit with Name, Custom Baby Gift for Birth",
        "price": "€18.90",
        "url": "https://www.amazon.de/dp/B0FYPSL8X1",
        "description": "A truly unique and personal gift for newborns! This bodysuit can be customised with the baby's name, making it a cherished keepsake for years to come. Perfect for birth announcements, baby showers, or as a special welcome gift.",
        "bullet_points": [
            "Fully personalised - Add baby's name for a unique gift",
            "Perfect keepsake - Memorable gift that lasts a lifetime",
            "Soft 100% cotton - Gentle on newborn skin",
            "Made in Germany - High-quality custom printing",
            "Various colours available - Choose your preferred style"
        ],
        "category": "Baby Bodysuits",
        "availability": "In stock",
        "delivery": "€4.50 delivery 30 April - 2 May",
        "features": {
            "colour": "Choice available",
            "material": "100% Cotton",
            "care_instructions": "Machine Wash",
            "country_of_origin": "Germany",
            "closure_type": "Pull On",
            "sleeve_type": "Long Sleeve"
        },
        "seller": "Familyshop-24de"
    },
    {
        "id": 93,
        "asin": "B0FYPUZ3M5",
        "title": "Personalised Baby Bib with Name, Drool Bib for Baby Boys and Girls",
        "price": "€12.90",
        "url": "https://www.amazon.de/dp/B0FYPUZ3M5",
        "description": "Keep your baby clean and stylish with this personalised drool bib! Custom embroidered with baby's name, it's both practical and adorable. Made from soft, absorbent materials perfect for teething and feeding time.",
        "bullet_points": [
            "Personalised embroidery - Baby's name stitched on the bib",
            "Soft & absorbent - Gentle on baby's skin, catches drool effectively",
            "Adjustable closure - Easy to put on and take off",
            "Perfect gift idea - Great for baby showers or newborns",
            "High-quality materials - Durable and long-lasting"
        ],
        "category": "Baby Bibs",
        "availability": "In stock",
        "delivery": "€4.50 delivery 30 April - 2 May",
        "features": {
            "colour": "Various",
            "material": "100% Cotton",
            "care_instructions": "Machine Wash",
            "country_of_origin": "Germany",
            "closure_type": "Snap closure"
        },
        "seller": "Familyshop-24de"
    },
    {
        "id": 94,
        "asin": "B0FYPWK9N7",
        "title": "Generisch Baby Bodysuit Twins Announcement, Double Trouble 2026 Romper",
        "price": "€19.90",
        "url": "https://www.amazon.de/dp/B0FYPWK9N7",
        "description": "Announce your twin pregnancy with this adorable 'Double Trouble 2026' bodysuit! Features a cute design perfect for revealing the exciting news of expecting twins to family and friends. A memorable way to share the double blessing!",
        "bullet_points": [
            "Twin pregnancy announcement - Creative 'Double Trouble' design",
            "Perfect for photos - Ideal for social media announcements",
            "Skin-friendly cotton - Soft 100% cotton for baby's comfort",
            "Made in Germany - Quality craftsmanship and finish",
            "Memorable keepsake - Capture this special moment"
        ],
        "category": "Baby Bodysuits",
        "availability": "In stock",
        "delivery": "€4.50 delivery 30 April - 2 May",
        "features": {
            "colour": "White",
            "material": "100% Cotton",
            "care_instructions": "Machine Wash",
            "country_of_origin": "Germany",
            "closure_type": "Pull On",
            "sleeve_type": "Long Sleeve"
        },
        "seller": "Familyshop-24de"
    },
    {
        "id": 95,
        "asin": "B0FYPYM2H4",
        "title": "Wooden Name Sign for Nursery, Personalised Baby Room Decoration",
        "price": "€24.90",
        "url": "https://www.amazon.de/dp/B0FYPYM2H4",
        "description": "Create a beautiful nursery with this personalised wooden name sign! Laser-cut from high-quality wood and custom painted in your choice of colours. Perfect for above the crib, on the wall, or as a photo prop. A lovely handmade gift for new parents.",
        "bullet_points": [
            "Laser-cut precision - Clean edges and detailed craftsmanship",
            "Custom colours available - Match your nursery decor",
            "Personalised with name - Baby's name cut from quality wood",
            "Ready to hang - Includes mounting hardware",
            "Eco-friendly materials - Sustainable wood source"
        ],
        "category": "Nursery Decor",
        "availability": "In stock",
        "delivery": "€4.50 delivery 30 April - 2 May",
        "features": {
            "colour": "Natural/Painted",
            "material": "Birch wood",
            "care_instructions": "Wipe clean",
            "country_of_origin": "Germany"
        },
        "seller": "Familyshop-24de"
    },
    {
        "id": 96,
        "asin": "B0FYQ1R5T8",
        "title": "Personalised Baby Muslin Cloth Set with Name, 3-Pack Swaddle Blankets",
        "price": "€29.90",
        "url": "https://www.amazon.de/dp/B0FYQ1R5T8",
        "description": "A beautiful set of 3 personalised muslin cloths/swaddle blankets, custom printed with baby's name. Soft, breathable and versatile - perfect for swaddling, burping, or as a light blanket. A practical and personal gift for newborns.",
        "bullet_points": [
            "Personalised set of 3 - Each cloth printed with baby's name",
            "Soft & breathable - 100% cotton muslin material",
            "Versatile use - Swaddling, burping, nursing cover, blanket",
            "Gets softer with washing - More comfortable with each use",
            "Perfect gift idea - Essential for every new parent"
        ],
        "images": ["https://m.media-amazon.com/images/I/placeholder.jpg"],
        "category": "Muslin Cloths",
        "availability": "In stock",
        "delivery": "€4.50 delivery 30 April - 2 May",
        "features": {
            "colour": "Various",
            "material": "100% Cotton Muslin",
            "care_instructions": "Machine Wash",
            "country_of_origin": "Germany",
            "dimensions": "120 x 120 cm"
        },
        "seller": "Familyshop-24de"
    },
    {
        "id": 97,
        "asin": "B0FYQ3V7P1",
        "title": "Generisch Baby Bodysuit for Pregnancy Announcement, Grandparents to be 2026",
        "price": "€16.90",
        "url": "https://www.amazon.de/dp/B0FYQ3V7P1",
        "description": "Surprise the future grandparents with this adorable bodysuit announcing their new role! 'Grandparents to be 2026' is the perfect way to share the exciting news with grandma and grandpa. A heartwarming gift that will create unforgettable moments.",
        "bullet_points": [
            "Grandparent announcement - Special way to tell the grandparents",
            "Emotional moment - Create lasting memories with this gift",
            "Soft cotton quality - Gentle and comfortable for baby",
            "Made in Germany - High-quality finish",
            "Perfect for photo shoots - Capture the grandparents' reaction"
        ],
        "category": "Baby Bodysuits",
        "availability": "In stock",
        "delivery": "€4.50 delivery 30 April - 2 May",
        "features": {
            "colour": "White",
            "material": "100% Cotton",
            "care_instructions": "Machine Wash",
            "country_of_origin": "Germany",
            "closure_type": "Pull On",
            "sleeve_type": "Long Sleeve"
        },
        "seller": "Familyshop-24de"
    },
    {
        "id": 98,
        "asin": "B0FYQ5Z9K3",
        "title": "Personalised Baby Towel with Hood and Name, Bath Towel for Newborns",
        "price": "€22.90",
        "url": "https://www.amazon.de/dp/B0FYQ5Z9K3",
        "description": "Wrap your little one in this soft, personalised hooded towel after bath time! Custom embroidered with baby's name, it makes every bath special. The hood keeps baby warm and cozy while the absorbent cotton dries quickly.",
        "bullet_points": [
            "Personalised embroidery - Baby's name on the towel",
            "Hooded design - Keeps baby warm and cozy after baths",
            "Soft & absorbent - High-quality cotton material",
            "Perfect size - Ideal for newborns and infants",
            "Great gift idea - Practical and personal present"
        ],
        "category": "Baby Towels",
        "availability": "In stock",
        "delivery": "€4.50 delivery 30 April - 2 May",
        "features": {
            "colour": "White/Cream",
            "material": "100% Cotton",
            "care_instructions": "Machine Wash",
            "country_of_origin": "Germany",
            "dimensions": "75 x 75 cm"
        },
        "seller": "Familyshop-24de"
    },
    {
        "id": 99,
        "asin": "B0FYQ82B6N",
        "title": "Generisch Baby Bodysuit for Pregnancy Proclamation, Uncle to be 2026",
        "price": "€16.90",
        "url": "https://www.amazon.de/dp/B0FYQ82B6N",
        "description": "Announce the pregnancy to the future uncle with this adorable 'Uncle to be 2026' bodysuit! A fun and loving way to involve siblings in the big news. Perfect for surprising your brother with the exciting announcement.",
        "bullet_points": [
            "Uncle announcement - Special way to tell your brother",
            "Fun & loving design - Involve siblings in the pregnancy news",
            "Soft cotton material - Comfortable for baby's skin",
            "Made in Germany - Quality craftsmanship",
            "Perfect for photos - Capture the uncle's reaction"
        ],
        "category": "Baby Bodysuits",
        "availability": "In stock",
        "delivery": "€4.50 delivery 30 April - 2 May",
        "features": {
            "colour": "White",
            "material": "100% Cotton",
            "care_instructions": "Machine Wash",
            "country_of_origin": "Germany",
            "closure_type": "Pull On",
            "sleeve_type": "Long Sleeve"
        },
        "seller": "Familyshop-24de"
    },
    {
        "id": 100,
        "asin": "B0FYQA5D9W",
        "title": "Personalised Baby Sleeping Bag with Name, Winter Sleeping Bag for Infants",
        "price": "€34.90",
        "url": "https://www.amazon.de/dp/B0FYQA5D9W",
        "description": "Keep your baby warm and cozy with this personalised sleeping bag! Custom embroidered with baby's name, it's perfect for safe sleep during colder months. Features shoulder snaps for easy dressing and a cozy design for peaceful nights.",
        "bullet_points": [
            "Personalised embroidery - Baby's name on the sleeping bag",
            "Safe sleep design - Replaces loose blankets for safety",
            "Warm & cozy - Perfect for winter nights",
            "Shoulder snaps - Easy to put on and take off",
            "Quality materials - Soft and breathable fabric"
        ],
        "category": "Baby Sleeping Bags",
        "availability": "In stock",
        "delivery": "€4.50 delivery 30 April - 2 May",
        "features": {
            "colour": "Various",
            "material": "Soft cotton blend",
            "care_instructions": "Machine Wash",
            "country_of_origin": "Germany",
            "size": "0-6 months"
        },
        "seller": "Familyshop-24de"
    }
]

# Füge neue Produkte hinzu
data['products'].extend(new_products)
data['products_scraped'] = len(data['products'])
data['scrape_date'] = "2026-04-28"

# Speichere aktualisierte Datei
with open('/data/.openclaw/workspace/familyshop-24/scraped_products.json', 'w') as f:
    json.dump(data, f, indent=2, ensure_ascii=False)

print(f"\nErfolgreich 10 neue Produkte hinzugefügt!")
print(f"Gesamtanzahl: {len(data['products'])} Produkte")
print(f"Neue ASINs: {', '.join([p['asin'] for p in new_products])}")
