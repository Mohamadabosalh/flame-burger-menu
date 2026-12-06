// Edit dishes here. IDs must be unique; cat: 1–6; pop: popular category.
const products = [
  {
    "id": 1,
    "cat": 1,
    "available": true,
    "pop": true,
    "badge": "popular",
    "price": 64,
    "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
    "name": {
      "he": "הפליים דאבל",
      "ar": "فليم دبل",
      "en": "The Flame Double"
    },
    "desc": {
      "he": "שתי קציצות סמאש, צ׳דר מיושנת, בצל מקורמל, חסה ורוטב פליים.",
      "ar": "قطعتا سماش، شيدر معتّق، بصل مكرمل، خس وصلصة فليم.",
      "en": "Two smashed patties, aged cheddar, caramelized onion, lettuce and Flame sauce."
    }
  },
  {
    "id": 2,
    "cat": 1,
    "available": true,
    "pop": true,
    "badge": "spicy",
    "price": 62,
    "image": "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=900&q=85",
    "name": {
      "he": "נאייטרו צ׳ילי",
      "ar": "نيترو تشيلي",
      "en": "Nitro Chili"
    },
    "desc": {
      "he": "דאבל בקר, צ׳דר, חלפיניו חרוך, איולי צ׳יפוטלה ובצל סגול.",
      "ar": "لحم دبل، شيدر، هالبينو مشوي، أيولي شيبوتلي وبصل أحمر.",
      "en": "Double beef, cheddar, charred jalapeño, chipotle aioli and red onion."
    }
  },
  {
    "id": 3,
    "cat": 1,
    "available": true,
    "pop": true,
    "badge": "recommended",
    "price": 59,
    "image": "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=900&q=85",
    "name": {
      "he": "קלאסיק 24",
      "ar": "كلاسيك 24",
      "en": "Classic 24"
    },
    "desc": {
      "he": "קציצת בקר 200 גרם, גבינה אמריקאית, ירקות טריים ורוטב הבית.",
      "ar": "200 غرام لحم، جبنة أمريكية، خضار طازجة وصلصة البيت.",
      "en": "200g beef patty, American cheese, fresh vegetables and house sauce."
    }
  },
  {
    "id": 4,
    "cat": 1,
    "available": true,
    "pop": false,
    "badge": null,
    "price": 66,
    "image": "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=900&q=85",
    "name": {
      "he": "סמוקי אנטריקוט",
      "ar": "سموكي أنتركوت",
      "en": "Smoky Entrecôte"
    },
    "desc": {
      "he": "בקר, פרוסות אנטריקוט מעושן, גאודה, איולי שום וקראנץ׳ בצל.",
      "ar": "لحم، شرائح أنتركوت مدخن، غودا، أيولي ثوم وبصل مقرمش.",
      "en": "Beef, smoked entrecôte, gouda, garlic aioli and crispy onions."
    }
  },
  {
    "id": 5,
    "cat": 2,
    "available": true,
    "pop": true,
    "badge": "popular",
    "price": 54,
    "image": "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=85",
    "name": {
      "he": "קריספי פייר",
      "ar": "كريسبي فاير",
      "en": "Crispy Fire"
    },
    "desc": {
      "he": "חזה עוף קריספי, קולסלאו, מלפפון חמוץ ומיונז סריראצ׳ה.",
      "ar": "دجاج مقرمش، كولسلو، مخلل ومايونيز سريراتشا.",
      "en": "Crispy chicken breast, coleslaw, pickles and sriracha mayo."
    }
  },
  {
    "id": 6,
    "cat": 2,
    "available": true,
    "pop": false,
    "badge": "spicy",
    "price": 56,
    "image": "https://images.unsplash.com/photo-1615297928064-24977384d0da?auto=format&fit=crop&w=900&q=85",
    "name": {
      "he": "הוט נאשוויל",
      "ar": "هوت ناشفيل",
      "en": "Hot Nashville"
    },
    "desc": {
      "he": "עוף נאשוויל חריף, חסה, חמוצים ורוטב ראנץ׳ קר.",
      "ar": "دجاج ناشفيل حار، خس، مخلل وصلصة رانش باردة.",
      "en": "Hot Nashville chicken, lettuce, pickles and cooling ranch."
    }
  },
  {
    "id": 7,
    "cat": 3,
    "available": true,
    "pop": true,
    "badge": "recommended",
    "price": 24,
    "image": "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=900&q=85",
    "name": {
      "he": "פרייז פליים",
      "ar": "فرايز فليم",
      "en": "Flame Fries"
    },
    "desc": {
      "he": "צ׳יפס פריך, תבלין מעושן, פרמזן ואיולי פליים.",
      "ar": "بطاطا مقرمشة، بهارات مدخنة، بارميزان وأيولي فليم.",
      "en": "Crispy fries, smoky seasoning, parmesan and Flame aioli."
    }
  },
  {
    "id": 8,
    "cat": 3,
    "available": true,
    "pop": false,
    "badge": null,
    "price": 29,
    "image": "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=900&q=85",
    "name": {
      "he": "טבעות זהב",
      "ar": "حلقات ذهبية",
      "en": "Golden Rings"
    },
    "desc": {
      "he": "טבעות בצל בציפוי בירה פריך עם דיפ ברביקיו מעושן.",
      "ar": "حلقات بصل بطبقة بيرة مقرمشة مع صلصة باربكيو.",
      "en": "Beer-battered onion rings with a smoky barbecue dip."
    }
  },
  {
    "id": 9,
    "cat": 4,
    "available": true,
    "pop": false,
    "badge": null,
    "price": 42,
    "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=85",
    "name": {
      "he": "גרין פייר",
      "ar": "غرين فاير",
      "en": "Green Fire"
    },
    "desc": {
      "he": "לבבות חסה, אבוקדו, עגבניות שרי, בצל סגול וויניגרט הדרים.",
      "ar": "خس، أفوكادو، طماطم كرزية، بصل أحمر وصلصة حمضيات.",
      "en": "Baby lettuce, avocado, cherry tomatoes, red onion and citrus vinaigrette."
    }
  },
  {
    "id": 10,
    "cat": 5,
    "available": true,
    "pop": true,
    "badge": "popular",
    "price": 36,
    "image": "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=85",
    "name": {
      "he": "מילקשייק סולטד קרמל",
      "ar": "ميلك شيك كراميل مملح",
      "en": "Salted Caramel Shake"
    },
    "desc": {
      "he": "גלידת וניל, קרמל מלוח, קצפת ושברי בייגלה.",
      "ar": "آيس كريم فانيلا، كراميل مملح، كريمة وقطع بريتزل.",
      "en": "Vanilla ice cream, salted caramel, whipped cream and pretzel crunch."
    }
  },
  {
    "id": 11,
    "cat": 5,
    "available": true,
    "pop": false,
    "badge": "recommended",
    "price": 39,
    "image": "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85",
    "name": {
      "he": "בראוני לבה",
      "ar": "براوني لافا",
      "en": "Lava Brownie"
    },
    "desc": {
      "he": "בראוני שוקולד חם, לב נוזלי, גלידת וניל ומלח ים.",
      "ar": "براوني شوكولاتة دافئ، قلب سائل، آيس كريم فانيلا وملح بحر.",
      "en": "Warm chocolate brownie, molten center, vanilla ice cream and sea salt."
    }
  },
  {
    "id": 12,
    "cat": 6,
    "available": true,
    "pop": false,
    "badge": null,
    "price": 16,
    "image": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
    "name": {
      "he": "לימונדת פחם",
      "ar": "ليمونادة الفحم",
      "en": "Charcoal Lemonade"
    },
    "desc": {
      "he": "לימון סחוט, נענע, פחם פעיל וסירופ אגבה.",
      "ar": "ليمون طازج، نعناع، فحم نشط وشراب أغاف.",
      "en": "Fresh lemon, mint, activated charcoal and agave."
    }
  },
  {
    "id": 13,
    "cat": 6,
    "available": true,
    "pop": false,
    "badge": null,
    "price": 14,
    "image": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=85",
    "name": {
      "he": "אייס טי אפרסק",
      "ar": "آيس تي خوخ",
      "en": "Peach Iced Tea"
    },
    "desc": {
      "he": "תה שחור, מחית אפרסק, לימון ונענע טרייה.",
      "ar": "شاي أسود، هريس خوخ، ليمون ونعناع طازج.",
      "en": "Black tea, peach purée, lemon and fresh mint."
    }
  }
];
