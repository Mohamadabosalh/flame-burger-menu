// Interface texts in Hebrew, Arabic and English.
const translations = {
  he: {
    navMenu:"תפריט", navStory:"הסיפור שלנו", navContact:"צור קשר", heroEyebrow:"אש אמיתית. חומרי גלם מעולים.",
    heroLine1:"המבורגר אמיתי.", heroLine2:"טעם אמיתי.", heroText:"בשר טרי שנטחן מדי יום, נצרב על אש גלויה ומוגש בדיוק כמו שהמבורגר צריך להיות.",
    exploreMenu:"לתפריט שלנו", reviews:"+500 ביקורות", freshBeef:"בקר טרי", scroll:"גלו עוד", menuEyebrow:"בחרו את הלהבה שלכם",
    ourMenu:"התפריט שלנו", menuIntro:"כל מנה מוכנה במקום מחומרי גלם טריים, בלי קיצורי דרך ועם הרבה אש.",
    search:"חיפוש בתפריט...", noResults:"לא מצאנו מנות מתאימות.", storyEyebrow:"לא עוד המבורגר",
    storyTitle:"אנחנו מאמינים<br>שאפשר לטעום <em>תשוקה.</em>", storyText:"הכול מתחיל בבשר מקומי איכותי, לחמניות בריוש שנאפות עבורנו וירקות שמגיעים טריים בכל בוקר. כל קציצה נמעכת על הפלאנצ'ה הלוהטת לקבלת קראסט מושלם.",
    freshDaily:"טרי<br>מדי יום", localBeef:"בקר מקומי", shortcuts:"קיצורי דרך", bigLove:"אהבה גדולה", visitEyebrow:"בואו רעבים",
    visitTitle:"הלהבה כבר דולקת.", location:"מיקום", address:"רחוב הדגמה 24, תל אביב<br><small>כתובת להמחשה בלבד</small>",
    hours:"שעות פתיחה", hoursValue:"א׳–ה׳ 12:00–00:00<br>ו׳–ש׳ 12:00–01:00", talk:"דברו איתנו", whatsapp:"WhatsApp",
    maps:"Google Maps", scanEyebrow:"התפריט אצלכם בנייד", scanTitle:"סרקו. בחרו. הזמינו.", yourOrder:"ההזמנה שלך",
    basket:"סל ההזמנה", addToOrder:"הוספה להזמנה", emptyCart:"הסל עדיין ריק", emptyCartText:"הוסיפו משהו טעים מהתפריט.",
    subtotal:"סכום ביניים", checkoutNote:"ההזמנה תישלח למסעדה דרך WhatsApp", sendOrder:"שליחת הזמנה ב־WhatsApp",
    details:"פרטים", added:"נוסף להזמנה", popular:"פופולרי", spicy:"חריף", recommended:"מומלץ",
    cats:["פופולרי","המבורגרים","עוף","תוספות","סלטים","קינוחים","משקאות"], orderHeading:"שלום FLAME BURGER, אשמח להזמין:"
  },
  ar: {
    navMenu:"القائمة", navStory:"قصتنا", navContact:"اتصل بنا", heroEyebrow:"نار حقيقية. مكونات ممتازة.",
    heroLine1:"برغر حقيقي.", heroLine2:"نكهة حقيقية.", heroText:"لحم طازج يُفرم يوميًا، يُشوى على اللهب ويُقدم كما يجب أن يكون البرغر.",
    exploreMenu:"اكتشف القائمة", reviews:"+500 مراجعة", freshBeef:"لحم طازج", scroll:"اكتشف المزيد", menuEyebrow:"اختر نكهتك",
    ourMenu:"قائمتنا", menuIntro:"كل طبق يُحضّر طازجًا من أجود المكونات، دون اختصارات ومع الكثير من النار.",
    search:"ابحث في القائمة...", noResults:"لم نجد أطباقًا مطابقة.", storyEyebrow:"ليس مجرد برغر",
    storyTitle:"نؤمن بأنك تستطيع<br>تذوق <em>الشغف.</em>", storyText:"كل شيء يبدأ بلحم محلي فاخر، خبز بريوش مخبوز خصيصًا لنا وخضروات طازجة كل صباح. تُضغط كل قطعة على الصاج الساخن لقشرة مثالية.",
    freshDaily:"طازج<br>يوميًا", localBeef:"لحم محلي", shortcuts:"اختصارات", bigLove:"حب كبير", visitEyebrow:"تعال جائعًا",
    visitTitle:"النار مشتعلة.", location:"الموقع", address:"شارع تجريبي 24، تل أبيب<br><small>عنوان للعرض فقط</small>",
    hours:"ساعات العمل", hoursValue:"الأحد–الخميس 12:00–00:00<br>الجمعة–السبت 12:00–01:00", talk:"تحدث معنا", whatsapp:"واتساب",
    maps:"خرائط Google", scanEyebrow:"القائمة على هاتفك", scanTitle:"امسح. اختر. اطلب.", yourOrder:"طلبك",
    basket:"سلة الطلب", addToOrder:"أضف إلى الطلب", emptyCart:"السلة فارغة", emptyCartText:"أضف شيئًا لذيذًا من القائمة.",
    subtotal:"المجموع", checkoutNote:"سيتم إرسال الطلب للمطعم عبر واتساب", sendOrder:"إرسال الطلب عبر واتساب",
    details:"التفاصيل", added:"تمت الإضافة", popular:"الأكثر طلبًا", spicy:"حار", recommended:"موصى به",
    cats:["الأكثر طلبًا","برغر","دجاج","إضافات","سلطات","حلويات","مشروبات"], orderHeading:"مرحبًا FLAME BURGER، أود أن أطلب:"
  },
  en: {
    navMenu:"Menu", navStory:"Our story", navContact:"Contact", heroEyebrow:"Real fire. Exceptional ingredients.",
    heroLine1:"Real Burgers.", heroLine2:"Real Flavor.", heroText:"Fresh beef ground daily, seared over an open flame and served exactly the way a burger should be.",
    exploreMenu:"Explore menu", reviews:"500+ reviews", freshBeef:"fresh beef", scroll:"Discover", menuEyebrow:"Choose your flame",
    ourMenu:"Our menu", menuIntro:"Every dish is made to order with fresh ingredients, no shortcuts, and plenty of fire.",
    search:"Search the menu...", noResults:"No matching dishes found.", storyEyebrow:"Not just another burger",
    storyTitle:"We believe you can<br>taste the <em>passion.</em>", storyText:"It starts with premium local beef, brioche buns baked for us, and vegetables delivered fresh every morning. Every patty is smashed on a blazing hot griddle for the perfect crust.",
    freshDaily:"fresh<br>daily", localBeef:"local beef", shortcuts:"shortcuts", bigLove:"big love", visitEyebrow:"Come hungry",
    visitTitle:"The fire is ready.", location:"Location", address:"24 Demo Street, Tel Aviv<br><small>Demo address only</small>",
    hours:"Opening hours", hoursValue:"Sun–Thu 12:00–00:00<br>Fri–Sat 12:00–01:00", talk:"Talk to us", whatsapp:"WhatsApp",
    maps:"Google Maps", scanEyebrow:"Menu on your phone", scanTitle:"Scan. Choose. Order.", yourOrder:"Your order",
    basket:"Order basket", addToOrder:"Add to order", emptyCart:"Your basket is empty", emptyCartText:"Add something delicious from the menu.",
    subtotal:"Subtotal", checkoutNote:"Your order will be sent to the restaurant via WhatsApp", sendOrder:"Send order on WhatsApp",
    details:"View details", added:"Added to order", popular:"Popular", spicy:"Spicy", recommended:"Recommended",
    cats:["Popular","Burgers","Chicken","Sides","Salads","Desserts","Drinks"], orderHeading:"Hi FLAME BURGER, I'd like to order:"
  }
};

