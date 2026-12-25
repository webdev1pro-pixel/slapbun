/* بيانات منيو SLAP BUN — الأسعار والأصناف من منيو الحساب الرسمي (هايلايت MENU) */
window.MENU_DEFAULT = {
  shop: {
    name: "SLAP BUN",
    latin: "slapbun",
    tagline: "مخبوزات وحلويات طازة، أوردر مسبق ٢٤–٤٨ ساعة",
    ig: "slapbun.eg",
    wa: "",
    currency: "ج.م",
    pay: "الدفع: InstaPay",
    pickup: "الاستلام أو التوصيل بيتحدد مع الأوردر"
  },
  cats: [
    { id: "croissant", ar: "كرواسون", en: "Croissants" },
    { id: "bread", ar: "خبز", en: "Bread" },
    { id: "rolls-sweet", ar: "رولز حلو", en: "Sweet Rolls" },
    { id: "rolls-savory", ar: "رولز سيفوري", en: "Savory Rolls" },
    { id: "cookies", ar: "كوكيز", en: "Cookies" },
    { id: "cakes", ar: "كيك", en: "Cakes" },
    { id: "jams", ar: "مربات", en: "Condiments" }
  ],
  items: [
    { id: "i1", cat: "croissant", ar: "كرواسون بالزبدة", en: "Butter Croissant", desc: "طبقات مقرمشة من برّه وطرية من جوّه", price: 70, img: "https://images.pexels.com/photos/19499019/pexels-photo-19499019.jpeg?auto=compress&cs=tinysrgb&w=600", sold: false },
    { id: "i2", cat: "croissant", ar: "بان أو شوكولا", en: "Pain au Chocolat", desc: "شوكولاتة سايحة جوّه عجينة الكرواسون", price: 85, img: "https://images.pexels.com/photos/31079905/pexels-photo-31079905.jpeg?auto=compress&cs=tinysrgb&w=600", sold: false },
    { id: "i3", cat: "croissant", ar: "كرواسون باللوز", en: "Almond Croissant", desc: "كريمة لوز وجوز مبروش فوق", price: 85, img: "", sold: false },
    { id: "i4", cat: "croissant", ar: "كرواسون كريم تشيز وزعتر", en: "Cream Cheese & Zatar Croissant", desc: "كريم تشيز وزعتر بلدي", price: 85, img: "", sold: false },
    { id: "i5", cat: "croissant", ar: "بوكس ميني كرواسون ١٢", en: "Mini Croissants Box 12", desc: "١٢ قطعة ميني للمشاركة", price: 440, img: "", sold: false },

    { id: "i6", cat: "bread", ar: "خبز ساوردو", en: "Sourdough Bread", desc: "خمير طبيعي وقشرة مقرمشة", price: 110, img: "https://images.pexels.com/photos/33972459/pexels-photo-33972459.jpeg?auto=compress&cs=tinysrgb&w=600", sold: false },
    { id: "i7", cat: "bread", ar: "تشاباتا (قطعتين)", en: "Ciabatta 2 pcs", desc: "قطعتين، قشرة رقيقة وقلب طري", price: 75, img: "", sold: false },
    { id: "i8", cat: "bread", ar: "توست كرواسون", en: "Croissant Toast Loaf", desc: "لوف توست بعجينة الكرواسون", price: 230, img: "", sold: false },
    { id: "i9", cat: "bread", ar: "بريوش لوف", en: "Brioche Bread Loaf", desc: "بريوش بالزبدة، حلو وطري", price: 230, img: "https://images.pexels.com/photos/33541425/pexels-photo-33541425.jpeg?auto=compress&cs=tinysrgb&w=600", sold: false },
    { id: "i10", cat: "bread", ar: "فوكاتشيا", en: "Focaccia", desc: "زيت زيتون وملح خشن — مقاس XL بـ ٢١٠", price: 180, img: "https://images.pexels.com/photos/18453905/pexels-photo-18453905.jpeg?auto=compress&cs=tinysrgb&w=600", sold: false },

    { id: "i11", cat: "rolls-sweet", ar: "سينامون رولز كلاسيك", en: "Classic Cinnamon Rolls", desc: "بوكس ٤ قطع · قرفة وسكر", price: 280, img: "https://images.pexels.com/photos/20449473/pexels-photo-20449473.jpeg?auto=compress&cs=tinysrgb&w=600", sold: false },
    { id: "i12", cat: "rolls-sweet", ar: "دارك شوكليت تشيز كيك رولز", en: "Dark Chocolate Cheesecake Rolls", desc: "بوكس ٤ قطع · شوكليت دارك وتشيز", price: 300, img: "", sold: false },
    { id: "i13", cat: "rolls-sweet", ar: "بيسكوف لوتس كراميل", en: "Biscoff Lotus Caramel", desc: "بوكس ٤ قطع · كراميل وبيسكوف", price: 340, img: "", sold: false },
    { id: "i14", cat: "rolls-sweet", ar: "بيستاشيو كريم شوكليت تشيب", en: "Pistachio Cream Chocolate Chip", desc: "بوكس ٤ قطع · كريمة فستق", price: 340, img: "", sold: false },
    { id: "i15", cat: "rolls-sweet", ar: "ستروبيري تشيز كيك", en: "Strawberry Cheese Cake", desc: "بوكس ٤ قطع · فراولة وتشيز", price: 310, img: "", sold: false },
    { id: "i16", cat: "rolls-sweet", ar: "كيندر بوينو ستايل", en: "Kinder Bueno Style", desc: "بوكس ٤ قطع · بندق وشوكليت", price: 340, img: "", sold: false },

    { id: "i17", cat: "rolls-savory", ar: "بيبروني بيتزا رول", en: "Pepperoni Pizza Roll", desc: "الرول الواحد · بيبروني وجبنة", price: 310, img: "", sold: false },
    { id: "i18", cat: "rolls-savory", ar: "جالابينو شيدر رول", en: "Jalapeño Cheddar Roll", desc: "الرول الواحد · حار مع شيدر", price: 320, img: "", sold: false },
    { id: "i19", cat: "rolls-savory", ar: "تشيزي فرنش أونيون رول", en: "Cheesy French Onion Roll", desc: "الرول الواحد · بصل كراميل وجبنة", price: 320, img: "", sold: false },
    { id: "i20", cat: "rolls-savory", ar: "جارليك باتر تشيز رول", en: "Garlic Butter Cheese Roll", desc: "الرول الواحد · توم وزبدة", price: 310, img: "", sold: false },

    { id: "i21", cat: "cookies", ar: "كوكيز شوكليت تشيب", en: "Chocolate Chip Cookie", desc: "طازة من الفرن كل يوم", price: 70, img: "https://images.pexels.com/photos/1626668/pexels-photo-1626668.jpeg?auto=compress&cs=tinysrgb&w=600", sold: false },
    { id: "i22", cat: "cookies", ar: "ريد فيلفيت بحشو لوتس", en: "Red Velvet + Lotus Filling", desc: "ريد فيلفيت وحشوة لوتس", price: 85, img: "", sold: false },
    { id: "i23", cat: "cookies", ar: "تريبل شوكليت", en: "Triple Chocolate", desc: "تلات أنواع شوكليت", price: 75, img: "", sold: false },
    { id: "i24", cat: "cookies", ar: "سولتد كراميل", en: "Salted Caramel", desc: "كراميل ورشة ملح", price: 75, img: "", sold: false },
    { id: "i25", cat: "cookies", ar: "ماتشا ووايت شوكليت", en: "Matcha White Chocolate", desc: "ماتشا مع وايت شوكليت", price: 90, img: "", sold: false },

    { id: "i26", cat: "cakes", ar: "كيك موز بالجوز", en: "Banana Bread with Walnuts", desc: "موز وجوز — القطعة", price: 290, img: "", sold: false },
    { id: "i27", cat: "cakes", ar: "كيك جزر بكريم تشيز", en: "Carrot Cake with Cream Cheese Frosting", desc: "كريم تشيز فروستنج", price: 290, img: "https://images.pexels.com/photos/5742606/pexels-photo-5742606.jpeg?auto=compress&cs=tinysrgb&w=600", sold: false },
    { id: "i28", cat: "cakes", ar: "كيك ليمون وبذور شيا", en: "Lemon Chia Seeds Zesty Cake", desc: "ليمون منعش وبذور شيا", price: 290, img: "", sold: false },
    { id: "i29", cat: "cakes", ar: "كيك بفروستنج بيستاشيو", en: "Pistachio Butter Frosting", desc: "فروستنج زبدة الفستق", price: 250, img: "", sold: false },
    { id: "i30", cat: "cakes", ar: "كيك شوكليت كرامب", en: "Chocolate Crumb", desc: "شوكليت وكرامب فوق", price: 250, img: "", sold: false },

    { id: "i31", cat: "jams", ar: "مربى فراولة بدون سكر ٣٠٠ جم", en: "Strawberry Jam — Sugar Free 300g", desc: "نباتي ١٠٠٪", price: 150, img: "https://images.pexels.com/photos/4613554/pexels-photo-4613554.jpeg?auto=compress&cs=tinysrgb&w=600", sold: false },
    { id: "i32", cat: "jams", ar: "مربى توت مشكل ٣٠٠ جم", en: "Mixed Berries 300g", desc: "نباتي ١٠٠٪", price: 190, img: "", sold: false },
    { id: "i33", cat: "jams", ar: "مربى مشمش ٣٠٠ جم", en: "Apricot Jam 300g", desc: "نباتي ١٠٠٪", price: 190, img: "", sold: false },
    { id: "i34", cat: "jams", ar: "مربى تين ٣٠٠ جم", en: "Fig Jam 300g", desc: "نباتي ١٠٠٪", price: 190, img: "", sold: false }
  ]
};
