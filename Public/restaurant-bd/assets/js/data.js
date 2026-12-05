/* ==========================================================================
   EMBER & SAGE (বাংলাদেশ সংস্করণ) — Restaurant Data Store
   Menu Items (24), Categories, Offers, Testimonials, Team, Gallery, Blog (6), FAQ
   ========================================================================== */

window.RESTAURANT_DATA = {
  brand: {
    name: "এমবার অ্যান্ড সেজ",
    englishName: "Ember & Sage",
    subtitle: "কিচেন অ্যান্ড গ্রিল",
    tagline: "কাঠের আগুনে রান্নার অনন্য স্বাদ।",
    address: "বাড়ি ৪২, রোড ১১, বনানী, ঢাকা ১২১৩, বাংলাদেশ",
    phone: "+880 1711-000184",
    email: "hello@emberandsage.com.bd",
    hours: {
      weekdays: "রবি – বৃহস্পতি: দুপুর ১২:০০ – রাত ১০:৩০",
      weekends: "শুক্র – শনি: দুপুর ১২:০০ – রাত ১১:৩০",
      sunday: "সরকারি ছুটির দিন: দুপুর ১২:৩০ – রাত ১১:০০"
    }
  },

  categoryLabels: {
    All: "সবগুলো",
    Starters: "স্টার্টার্স",
    "Main Course": "মেইন কোর্স",
    Pizza: "পিৎজা",
    Burgers: "বার্গার",
    Pasta: "পাস্তা",
    Seafood: "সি-ফুড",
    Desserts: "ডেজার্ট",
    Drinks: "পানীয়"
  },

  dietaryLabels: {
    All: "সব ধরন",
    Vegetarian: "ভেজিটেরিয়ান",
    Vegan: "ভেগান",
    "Gluten-Free": "গ্লুটেন-ফ্রি",
    Spicy: "স্পাইসি / ঝাল"
  },

  galleryCategoryLabels: {
    All: "সবগুলো",
    Food: "খাবার",
    Interior: "অন্দরসজ্জা",
    Exterior: "বাইরের পরিবেশ",
    "Chef & Kitchen": "শেফ ও কিচেন",
    Events: "ইভেন্ট"
  },

  categories: [
    { key: "Starters", name: "স্টার্টার্স", count: "৩টি পদ", image: "https://images.unsplash.com/photo-1541014741259-de529411b96a?auto=format&fit=crop&w=700&q=80" },
    { key: "Main Course", name: "মেইন কোর্স", count: "৪টি পদ", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80" },
    { key: "Pizza", name: "পিৎজা", count: "৩টি পদ", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80" },
    { key: "Burgers", name: "বার্গার", count: "৩টি পদ", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80" },
    { key: "Pasta", name: "পাস্তা", count: "৩টি পদ", image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=700&q=80" },
    { key: "Seafood", name: "সি-ফুড", count: "৩টি পদ", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=700&q=80" },
    { key: "Desserts", name: "ডেজার্ট", count: "৩টি পদ", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=700&q=80" },
    { key: "Drinks", name: "পানীয়", count: "২টি পানীয়", image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=700&q=80" }
  ],

  menuItems: [
    // STARTERS (3)
    {
      id: "charred-burrata-heirloom",
      name: "উড-রোস্টেড বুরাতা ও ডুমুর",
      category: "Starters",
      price: 780,
      rating: 4.9,
      reviews: 142,
      badge: "সেরা বিক্রিত",
      featured: true,
      available: true,
      prepTime: "১২ মিনিট",
      calories: "৪১০ ক্যালোরি",
      shortDesc: "ক্রেমি বুরাতা চিজের সাথে কাঠের আঁচে রোস্ট করা মিষ্টি ডুমুর, বালসামিক গ্লেজ, পেস্তা ও গরম সাওয়ারডো ব্রেড।",
      fullDesc: "আমাদের সিগনেচার স্টার্টার—তাজা ক্রেমি বুরাতা চিজ ও ওক কাঠের আঁচে হালকা ঝলসানো মিষ্টি ডুমুরের দারুণ মেলবন্ধন। ওপরে ছড়ানো বালসামিক গ্লেজ, ভাজা পেস্তাবাদাম, সামুদ্রিক লবণ ও গরম গ্রিল্ড সাওয়ারডো।",
      ingredients: ["বুরাতা চিজ", "রোস্টেড ডুমুর", "বালসামিক গ্লেজ", "পেস্তাবাদাম", "রকেট পাতা", "হার্থ সাওয়ারডো"],
      portions: [{ label: "স্ট্যান্ডার্ড (১–২ জন)", priceDelta: 0 }, { label: "শেয়ারিং বোর্ড (৩–৪ জন)", priceDelta: 450 }],
      image: "https://images.unsplash.com/photo-1541014741259-de529411b96a?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "crispy-artichoke-aioli",
      name: "ক্রিস্পি রোমান আর্টিচোক ও লেমন আইওলি",
      category: "Starters",
      price: 650,
      rating: 4.7,
      reviews: 89,
      badge: null,
      featured: false,
      available: true,
      prepTime: "১৪ মিনিট",
      calories: "৩৪০ ক্যালোরি",
      shortDesc: "মচমচে ভাজা বেবি আর্টিচোক, সাথে জাফরান-লেমন আইওলি ও গ্রেটেড পারমিজান চিজ।",
      fullDesc: "হালকা সুজির আস্তরণে সোনালি করে ভাজা কচি আর্টিচোক। পরিবেশিত হয় ঘরে তৈরি জাফরান ও কাগজি লেবুর আইওলি, তাজা পার্সলে এবং পারমিজান চিজের সাথে।",
      ingredients: ["বেবি আর্টিচোক", "কাগজি লেবু", "জাফরান আইওলি", "পারমিজান চিজ", "তাজা পার্সলে"],
      portions: [{ label: "রেগুলার", priceDelta: 0 }, { label: "লার্জ", priceDelta: 250 }],
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "steak-tartare-brioche",
      name: "হ্যান্ড-কাট প্রাইম বিফ টারটার ও ব্রায়োশ",
      category: "Starters",
      price: 920,
      rating: 4.8,
      reviews: 104,
      badge: "শেফের পছন্দ",
      featured: false,
      available: true,
      prepTime: "১০ মিনিট",
      calories: "৩৯০ ক্যালোরি",
      shortDesc: "প্রাইম বিফ টেন্ডারলয়েন, কিউরড এগ ইয়োক, কেপার্স ও বাটার টোস্টেড ব্রায়োশ ব্রেড।",
      fullDesc: "হাতে কুচি করা প্রাইম বিফ টেন্ডারলয়েন, সাথে ডিজন মাস্টার্ড, পেঁয়াজ কুচি ও খাঁটি অলিভ অয়েল। ওপরে কনফিট ডিমের কুসুম ও পাশে মাখনে ভাজা মচমচে ব্রায়োশ টোস্ট।",
      ingredients: ["প্রাইম টেন্ডারলয়েন", "কনফিট এগ ইয়োক", "কেপার্স", "মাস্টার্ড সিড", "টোস্টেড ব্রায়োশ"],
      portions: [{ label: "রেগুলার", priceDelta: 0 }],
      image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=800&q=80"
    },

    // MAIN COURSE (4)
    {
      id: "oak-grilled-ribeye",
      name: "৩৫-দিন ড্রাই-এজড ওক-গ্রিলড রিবআই স্টেক",
      category: "Main Course",
      price: 2650,
      rating: 4.9,
      reviews: 218,
      badge: "সেরা বিক্রিত",
      featured: true,
      available: true,
      prepTime: "২৪ মিনিট",
      calories: "৮২০ ক্যালোরি",
      shortDesc: "৩৫ দিন ড্রাই-এজড প্রাইম রিবআই স্টেক, ওক কাঠের আঁচে গ্রিল করা—সাথে রোজমেরি গার্লিক বাটার ও রোস্টেড পটেটো।",
      fullDesc: "আমাদের সিগনেচার ৩৫-দিন ড্রাই-এজড হালাল প্রাইম বিফ রিবআই কাঠের কয়লায় নিখুঁতভাবে গ্রিল করা। সাথে থাকছে রোস্টেড রসুন-রোজমেরি বাটার, হার্থ-বেইকড বেবি পটেটো ও হাউস ব্ল্যাক পেপার জ্যু।",
      ingredients: ["প্রাইম রিবআই (হালাল)", "রোজমেরি বাটার", "রোস্টেড রসুন", "বেবি পটেটো", "ব্ল্যাক পেপার জ্যু"],
      portions: [{ label: "৩০০ গ্রাম স্ট্যান্ডার্ড", priceDelta: 0 }, { label: "৪৫০ গ্রাম বোন-ইন", priceDelta: 850 }],
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "herb-roasted-chicken",
      name: "হার্ব ও বাটার রোস্টেড হাফ চিকেন",
      category: "Main Course",
      price: 1250,
      rating: 4.8,
      reviews: 156,
      badge: "জনপ্রিয়",
      featured: true,
      available: true,
      prepTime: "২২ মিনিট",
      calories: "৬৪০ ক্যালোরি",
      shortDesc: "সেজ ও লেমন হার্ব ব্রাইনে ম্যারিনেট করা কাঠের আঁচে রোস্টেড চিকেন, সাথে ক্রিমি ম্যাশড পটেটো।",
      fullDesc: "২৪ ঘণ্টা তাজা সেজ, থাইম ও লেবুর রসে ম্যারিনেট করা অর্ধেক চিকেন ওক-উড ওভেনে সোনালি করে রোস্ট করা। পরিবেশিত হয় সিল্কি ম্যাশড পটেটো ও হার্ব জ্যুয়ের সাথে।",
      ingredients: ["দেশি/ফ্রি-রেঞ্জ চিকেন", "গার্ডেন সেজ", "লেমন বাটার", "ম্যাশড পটেটো", "রোস্টেড গাজর"],
      portions: [{ label: "হাফ চিকেন", priceDelta: 0 }, { label: "ফুল চিকেন (শেয়ারিং)", priceDelta: 950 }],
      image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "braised-short-rib",
      name: "এস্প্রেসো-ব্রেইজড বিফ শর্ট রিব",
      category: "Main Course",
      price: 1950,
      rating: 4.9,
      reviews: 134,
      badge: "শেফের পছন্দ",
      featured: false,
      available: true,
      prepTime: "১৮ মিনিট",
      calories: "৭৬০ ক্যালোরি",
      shortDesc: "ধীর আঁচে নরম করে রান্না করা বিফ শর্ট রিব, সাথে পোলেন্তা ও ক্যারামেলাইজড অনিয়ন গ্লেজ।",
      fullDesc: "৮ ঘণ্টা ধরে রোস্টেড কফি ও মসলার ফ্লেভারে ধীর আঁচে রান্না করা হালাল বিফ শর্ট রিব, যা মুখে দিলেই গলে যায়। সাথে থাকছে বাটারি পোলেন্তা ও গ্রিল্ড অ্যাসপারাগাস।",
      ingredients: ["বিফ শর্ট রিব", "এস্প্রেসো গ্লেজ", "ক্রিমি পোলেন্তা", "গ্রিল্ড অ্যাসপারাগাস", "শ্যালটস"],
      portions: [{ label: "স্ট্যান্ডার্ড", priceDelta: 0 }],
      image: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "roasted-cauliflower-steak",
      name: "হারিসা ও তাহিনি ফুলকপি স্টেক",
      category: "Main Course",
      price: 890,
      rating: 4.7,
      reviews: 78,
      badge: null,
      featured: false,
      available: true,
      prepTime: "১৮ মিনিট",
      calories: "৪৬০ ক্যালোরি",
      shortDesc: "স্মোকি হারিসা মসলায় রোস্ট করা ফুলকপি স্টেক, সাথে তাহিনি ড্রেসিং ও ডালিমের দানা।",
      fullDesc: "মসলাদার রোজ হারিসা পেস্টে মাখিয়ে কাঠের ওভেনে রোস্ট করা ঘন ফুলকপি স্টেক। নিচে লেমন-তাহিনি সস এবং ওপরে তাজা ডালিম, ভাজা আমন্ড ও ধনেপাতা।",
      ingredients: ["তাজা ফুলকপি", "হারিসা স্পাইস", "তাহিনি সস", "ডালিমের দানা", "ভাজা আমন্ড"],
      portions: [{ label: "স্ট্যান্ডার্ড", priceDelta: 0 }],
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80"
    },

    // PIZZA (3)
    {
      id: "truffle-wild-mushroom-pizza",
      name: "ব্ল্যাক ট্রাফল ও ওয়াইল্ড মাশরুম পিৎজা",
      category: "Pizza",
      price: 1280,
      rating: 4.9,
      reviews: 192,
      badge: "সেরা বিক্রিত",
      featured: true,
      available: true,
      prepTime: "১৫ মিনিট",
      calories: "৬৮০ ক্যালোরি",
      shortDesc: "৭২-ঘণ্টা ফার্মেন্টেড সাওয়ারডো ক্রাস্টে রোস্টেড মাশরুম, ফনটিনা চিজ ও ট্রাফল অয়েল।",
      fullDesc: "আমাদের ঐতিহ্যবাহী ৭২-ঘণ্টা ফার্মেন্টেড সাওয়ারডো ডো-তে কাঠের ওভেনে বেক করা। ওপরে রোস্টেড মাশরুম, গলানো ফনটিনা ও মোজারেলা চিজ, তাজা থাইম এবং সুগন্ধি ট্রাফল অয়েল।",
      ingredients: ["৭২-ঘণ্টা সাওয়ারডো", "রোস্টেড মাশরুম", "ফনটিনা ও মোজারেলা", "ট্রাফল অয়েল", "তাজা থাইম"],
      portions: [{ label: "১২ ইঞ্চি (৬ স্লাইস)", priceDelta: 0 }, { label: "১৬ ইঞ্চি ফ্যামিলি", priceDelta: 550 }],
      image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "hot-honey-soppressata-pizza",
      name: "স্পাইসি বিফ পেপারোনি ও হট হানি পিৎজা",
      category: "Pizza",
      price: 1180,
      rating: 4.8,
      reviews: 165,
      badge: "জনপ্রিয়",
      featured: false,
      available: true,
      prepTime: "১৪ মিনিট",
      calories: "৭২০ ক্যালোরি",
      shortDesc: "হালাল বিফ পেপারোনি, ফ্রেশ মোজারেলা, মরিচের গুঁড়া ও খাঁটি সুন্দরবনের চিলি-হানি ড্রিযল।",
      fullDesc: "মচমচে ক্রাস্টের ওপর টমেটো সস, প্রিমিয়াম হালাল বিফ পেপারোনি, প্রোভোলোন ও মোজারেলা চিজ। ওভেন থেকে নামিয়েই দেওয়া হয় সুন্দরবনের খাঁটি মধু ও লাল মরিচের ঝাল-মিষ্টি গ্লেজ।",
      ingredients: ["সাওয়ারডো ক্রাস্ট", "বিফ পেপারোনি (হালাল)", "চিলি-ইনফিউজড হানি", "মোজারেলা চিজ", "অরিগ্যানো"],
      portions: [{ label: "১২ ইঞ্চি (৬ স্লাইস)", priceDelta: 0 }, { label: "১৬ ইঞ্চি ফ্যামিলি", priceDelta: 520 }],
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "margherita-bufala-pizza",
      name: "ক্লাসিক মার্গেরিটা দি বুফালা পিৎজা",
      category: "Pizza",
      price: 980,
      rating: 4.8,
      reviews: 141,
      badge: null,
      featured: false,
      available: true,
      prepTime: "১২ মিনিট",
      calories: "৫৯০ ক্যালোরি",
      shortDesc: "সান মারজানো টমেটো সস, বুফালা মোজারেলা, তাজা বেসিল পাতা ও এক্সট্রা ভার্জিন অলিভ অয়েল।",
      fullDesc: "নেপোলিটান স্টাইলে ৮৫০° ফারেনহাইট কাঠের ওভেনে মাত্র ৯০ সেকেন্ডে বেক করা ক্লাসিক মার্গেরিটা—তাজা বেসিল পাতা ও নরম মোজারেলা চিজের বিশুদ্ধ স্বাদ।",
      ingredients: ["সান মারজানো টমেটো", "বুফালা মোজারেলা", "তাজা বেসিল", "অলিভ অয়েল", "সাওয়ারডো ডো"],
      portions: [{ label: "১২ ইঞ্চি (৬ স্লাইস)", priceDelta: 0 }, { label: "১৬ ইঞ্চি ফ্যামিলি", priceDelta: 450 }],
      image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=80"
    },

    // BURGERS (3)
    {
      id: "wagyu-ember-burger",
      name: "এমবার ডাবল বিফ স্ম্যাশ বার্গার",
      category: "Burgers",
      price: 790,
      rating: 4.9,
      reviews: 230,
      badge: "সেরা বিক্রিত",
      featured: true,
      available: true,
      prepTime: "১৬ মিনিট",
      calories: "৮১০ ক্যালোরি",
      shortDesc: "ডাবল স্ম্যাশড বিফ প্যাটি, এজেড চেডার চিজ, ক্যারামেলাইজড অনিয়ন ও ট্রাফল-গার্লিক আইওলি।",
      fullDesc: "জুসি ডাবল হালাল বিফ স্ম্যাশ প্যাটি, সাথে গলানো চেডার চিজ, স্মোকি অনিয়ন জ্যাম ও হাউস স্পেশাল আইওলি—নরম বাটার ব্রায়োশ বানের ভেতরে, সাথে রোজমেরি ফ্রেঞ্চ ফ্রাই।",
      ingredients: ["ডাবল বিফ প্যাটি", "এজেড চেডার", "ক্যারামেলাইজড অনিয়ন", "ব্রায়োশ বান", "ফ্রেঞ্চ ফ্রাই"],
      portions: [{ label: "সিঙ্গেল (ফ্রাইসহ)", priceDelta: 0 }, { label: "ডাবল প্যাটি (ফ্রাইসহ)", priceDelta: 250 }],
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "crispy-buttermilk-chicken-burger",
      name: "ক্রিস্পি বাটারমিল্ক চিকেন বার্গার",
      category: "Burgers",
      price: 650,
      rating: 4.7,
      reviews: 118,
      badge: null,
      featured: false,
      available: true,
      prepTime: "১৫ মিনিট",
      calories: "৭৪০ ক্যালোরি",
      shortDesc: "মসলাদার বাটারমিল্কে ম্যারিনেট করা ক্রিস্পি চিকেন থাই, পিকলস ও হানি-মাস্টার্ড স্ল।",
      fullDesc: "বাইরে মচমচে ও ভেতরে রসালো ফ্রাইড চিকেন থাই, সাথে ফ্রেশ কোলস্ল, টক-ঝাল পিকলস ও হানি-মাস্টার্ড সস—টোস্টেড ব্রায়োশ বানে পরিবেশিত।",
      ingredients: ["ক্রিস্পি চিকেন থাই", "বাটারমিল্ক কোটিং", "কোলস্ল", "পিকলস", "ব্রায়োশ বান"],
      portions: [{ label: "স্ট্যান্ডার্ড (ফ্রাইসহ)", priceDelta: 0 }],
      image: "https://images.unsplash.com/photo-1615297928064-24977384d0da?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "smoked-portobello-burger",
      name: "গ্রিল্ড পোর্টোবেলো ও হালৌমি বার্গার",
      category: "Burgers",
      price: 620,
      rating: 4.6,
      reviews: 72,
      badge: null,
      featured: false,
      available: true,
      prepTime: "১৪ মিনিট",
      calories: "৫৮০ ক্যালোরি",
      shortDesc: "বালসামিক গ্লেজড পোর্টোবেলো মাশরুম, গ্রিল্ড হালৌমি চিজ, অ্যাভোকাডো ও পেস্তো সস।",
      fullDesc: "নিরামিষভোজীদের জন্য দারুণ পছন্দ—কাঠের আঁচে গ্রিল করা বড় পোর্টোবেলো মাশরুম, সোনালি হালৌমি চিজ, তাজা রকেট পাতা ও বেসিল পেস্তো।",
      ingredients: ["পোর্টোবেলো মাশরুম", "হালৌমি চিজ", "বেসিল পেস্তো", "রকেট পাতা", "ব্রায়োশ বান"],
      portions: [{ label: "স্ট্যান্ডার্ড (ফ্রাইসহ)", priceDelta: 0 }],
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80"
    },

    // PASTA (3)
    {
      id: "lobster-saffron-tagliolini",
      name: "লবস্টার ও জাফরান তাগলিওলিনি পাস্তা",
      category: "Pasta",
      price: 1650,
      rating: 4.9,
      reviews: 175,
      badge: "শেফের পছন্দ",
      featured: true,
      available: true,
      prepTime: "১৮ মিনিট",
      calories: "৬৩০ ক্যালোরি",
      shortDesc: "হাতে তৈরি তাগলিওলিনি পাস্তা, সুইট লবস্টার চাঙ্ক, জাফরান বাটার ও চেরি টমেটো।",
      fullDesc: "প্রতিদিন তাজা তৈরি করা এগ পাস্তা, সাথে রসালো লবস্টারের টুকরো, সুগন্ধি জাফরান ক্রিম-বাটার সস, মিষ্টি চেরি টমেটো ও তাজা লেবুর জেস্ট।",
      ingredients: ["হাতে তৈরি তাগলিওলিনি", "লবস্টার মিট", "জাফরান বাটার", "চেরি টমেটো", "চাইভস"],
      portions: [{ label: "রেগুলার", priceDelta: 0 }, { label: "লার্জ শেয়ারিং", priceDelta: 650 }],
      image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "cacio-e-pepe-tonnarelli",
      name: "ট্রাফল কাচিও এ পেপে তোন্নারেলি",
      category: "Pasta",
      price: 980,
      rating: 4.8,
      reviews: 149,
      badge: "জনপ্রিয়",
      featured: false,
      available: true,
      prepTime: "১৪ মিনিট",
      calories: "৬১০ ক্যালোরি",
      shortDesc: "এজেড পেকোরিনো চিজ, ক্র্যাকড গোলমরিচ ও ব্ল্যাক ট্রাফল বাটারে মাখানো ক্লাসিক রোমান পাস্তা।",
      fullDesc: "সিল্কি তোন্নারেলি পাস্তার সাথে ২৪ মাস এজেড পেকোরিনো রোমানো চিজ ও তাজা গুঁড়ো করা কালো গোলমরিচের ঐতিহ্যবাহী রোমান রেসিপি।",
      ingredients: ["তোন্নারেলি পাস্তা", "পেকোরিনো চিজ", "কালো গোলমরিচ", "ট্রাফল বাটার"],
      portions: [{ label: "রেগুলার", priceDelta: 0 }],
      image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "wild-boar-ragu-pappardelle",
      name: "স্লো-ব্রেইজড বিফ রাগু পাপ্পারদেল্লে",
      category: "Pasta",
      price: 1150,
      rating: 4.8,
      reviews: 112,
      badge: null,
      featured: false,
      available: true,
      prepTime: "১৬ মিনিট",
      calories: "৭১০ ক্যালোরি",
      shortDesc: "ধীর আঁচে রান্না করা রিচ বিফ রাগু সসে মোড়ানো প্রশস্ত পাপ্পারদেল্লে পাস্তা ও পারমিজান।",
      fullDesc: "টমেটো, রোজমেরি ও মসলার সাথে ঘণ্টার পর ঘণ্টা রান্না করা নরম বিফ রাগু এবং চওড়া পাপ্পারদেল্লে পাস্তা—ওপরে পারমিজান চিজের প্রলেপ।",
      ingredients: ["পাপ্পারদেল্লে পাস্তা", "ব্রেইজড বিফ রাগু", "রোস্টেড টমেটো", "রোজমেরি", "পারমিজান"],
      portions: [{ label: "রেগুলার", priceDelta: 0 }],
      image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80"
    },

    // SEAFOOD (3)
    {
      id: "pan-seared-king-salmon",
      name: "ক্রিস্পি-স্কিন কিং স্যামন ও ফেনেল",
      category: "Seafood",
      price: 1850,
      rating: 4.9,
      reviews: 164,
      badge: "জনপ্রিয়",
      featured: false,
      available: true,
      prepTime: "১৮ মিনিট",
      calories: "৫৪০ ক্যালোরি",
      shortDesc: "প্যান-সিয়ার্ড নরওয়েজিয়ান স্যামন, রোস্টেড ফেনেল ও সাইট্রাস বাটার সস।",
      fullDesc: "বাইরে মচমচে ও ভেতরে নরম কিং স্যামন ফিলে, পরিবেশিত হয় গ্রিল্ড অ্যাসপারাগাস, রোস্টেড ফেনেল এবং ক্রিমি লেমন-বাটার সসের সাথে।",
      ingredients: ["নরওয়েজিয়ান স্যামন", "ফেনেল বাল্ব", "অ্যাসপারাগাস", "লেমন বাটার সস", "হার্ব অয়েল"],
      portions: [{ label: "স্ট্যান্ডার্ড", priceDelta: 0 }],
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "grilled-mediterranean-branzino",
      name: "উড-গ্রিল্ড হোল সিবাস (ব্রানজিনো)",
      category: "Seafood",
      price: 2150,
      rating: 4.8,
      reviews: 95,
      badge: "শেফের পছন্দ",
      featured: false,
      available: true,
      prepTime: "২২ মিনিট",
      calories: "৫১০ ক্যালোরি",
      shortDesc: "ওক কাঠের আঁচে গ্রিল করা আস্ত সিবাস মাছ, সাথে চার্ড লেমন ও অলিভ-কেপার্স সালসা।",
      fullDesc: "রোজমেরি ও লেবু দিয়ে স্টাফ করে কাঠের আগুনে গ্রিল করা তাজা সামুদ্রিক সিবাস। ওপরে ভাজা কেপার্স, কলামাতা অলিভ ও গার্লিক-অলিভ অয়েল।",
      ingredients: ["হোল সিবাস মাছ", "চার্ড লেমন", "ভাজা কেপার্স", "অলিভ", "তাজা রোজমেরি"],
      portions: [{ label: "হোল ফিশ (১–২ জন)", priceDelta: 0 }],
      image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "seared-sea-scallops",
      name: "প্যান-সিয়ার্ড স্ক্যালপস ও সুইট কর্ন রিসোটো",
      category: "Seafood",
      price: 1980,
      rating: 4.9,
      reviews: 121,
      badge: null,
      featured: false,
      available: true,
      prepTime: "১৬ মিনিট",
      calories: "৫৬০ ক্যালোরি",
      shortDesc: "সোনালি করে সিয়ার করা সামুদ্রিক স্ক্যালপস, ক্রিমি সুইট কর্ন রিসোটো ও হার্ব অয়েল।",
      fullDesc: "বাটারে সোনালি করে ভাজা প্রিমিয়াম স্ক্যালপস, সাথে ভুট্টা ও পারমিজান চিজের ক্রিমি রিসোটো এবং তাজা চাইলস অয়েল।",
      ingredients: ["সি স্ক্যালপস", "সুইট কর্ন রিসোটো", "পারমিজান চিজ", "হার্ব অয়েল"],
      portions: [{ label: "স্ট্যান্ডার্ড", priceDelta: 0 }],
      image: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=800&q=80"
    },

    // DESSERTS (3)
    {
      id: "burnt-basque-cheesecake",
      name: "সান সেবাস্তিয়ান বার্ন্ট চিজকেক",
      category: "Desserts",
      price: 580,
      rating: 4.9,
      reviews: 187,
      badge: "সেরা বিক্রিত",
      featured: false,
      available: true,
      prepTime: "৮ মিনিট",
      calories: "৪৯০ ক্যালোরি",
      shortDesc: "ক্যারামেলাইজড ওপরের স্তর ও ভেতরে গলে যাওয়া ভ্যানিলা ক্রিম চিজ—সাথে বেরি কম্পোট।",
      fullDesc: "উচ্চ তাপমাত্রায় বেক করা ঐতিহ্যবাহী স্প্যানিশ বার্ন্ট চিজকেক, যার ভেতরটা মোলায়েম ও ক্রিমি। সাথে থাকছে তাজা স্ট্রবেরি ও ব্লুবেরি কম্পোট।",
      ingredients: ["ক্রিম চিজ", "ভ্যানিলা বিন", "হেভি ক্রিম", "বেরি কম্পোট"],
      portions: [{ label: "১ স্লাইস", priceDelta: 0 }, { label: "হোল কেক (৬–৮ স্লাইস)", priceDelta: 2400 }],
      image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "dark-chocolate-torte",
      name: "ডার্ক চকলেট ও এস্প্রেসো টর্ট",
      category: "Desserts",
      price: 620,
      rating: 4.8,
      reviews: 132,
      badge: null,
      featured: false,
      available: true,
      prepTime: "৮ মিনিট",
      calories: "৫২০ ক্যালোরি",
      shortDesc: "৭০% বেলজিয়ান ডার্ক চকলেট ও এস্প্রেসোর ফ্লাওয়ারলেস কেক, সাথে হুইপড ক্রিম।",
      fullDesc: "চকলেট প্রেমীদের জন্য স্বর্গীয় স্বাদ—ফ্লাওয়ারলেস ডার্ক চকলেট টর্ট, ওপরে সামান্য সি-সল্ট এবং পাশে ভ্যানিলা হুইপড ক্রিম।",
      ingredients: ["৭০% ডার্ক চকলেট", "এস্প্রেসো শট", "ভ্যানিলা ক্রিম", "সি-সল্ট"],
      portions: [{ label: "১ স্লাইস", priceDelta: 0 }],
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "espresso-mascarpone-tiramisu",
      name: "টেবিল-সাইড ক্লাসিক তিরামিসু",
      category: "Desserts",
      price: 550,
      rating: 4.9,
      reviews: 158,
      badge: "জনপ্রিয়",
      featured: false,
      available: true,
      prepTime: "৬ মিনিট",
      calories: "৪৪০ ক্যালোরি",
      shortDesc: "এস্প্রেসোতে ভেজানো লেডিফিঙ্গার বিস্কুট, মাস্কারপোনে ক্রিম ও কোকো পাউডার (সম্পূর্ণ অ্যালকোহল-মুক্ত)।",
      fullDesc: "ইতালীয় ক্লাসিক তিরামিসু, সম্পূর্ণ হালাল ও অ্যালকোহল-মুক্তভাবে সিঙ্গেল-অরিজিন এস্প্রেসো এবং তাজা মাস্কারপোনে ক্রিম দিয়ে তৈরি।",
      ingredients: ["মাস্কারপোনে ক্রিম", "সিঙ্গেল-অরিজিন এস্প্রেসো", "লেডিফিঙ্গার বিস্কুট", "কোকো পাউডার"],
      portions: [{ label: "সিঙ্গেল সার্ভ", priceDelta: 0 }],
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80"
    },

    // DRINKS (2)
    {
      id: "smoked-rosemary-old-fashioned",
      name: "স্মোকড রোজমেরি ও ডুমুর ক্রাফট মকটেল",
      category: "Drinks",
      price: 420,
      rating: 4.9,
      reviews: 144,
      badge: "সিগনেচার",
      featured: false,
      available: true,
      prepTime: "৫ মিনিট",
      calories: "১৪০ ক্যালোরি",
      shortDesc: "আগুনে ঝলসানো তাজা রোজমেরির ধোঁয়া, ডুমুর সিরাপ, কমলার রস ও জিঞ্জার স্পাইস (০% অ্যালকোহল)।",
      fullDesc: "আমাদের সিগনেচার জিরো-প্রুফ মকটেল—তাজা রোজমেরি পাতা টর্চ করে ধোঁয়ার অ্যারোমা যোগ করা হয়, সাথে ডুমুর-দারুচিনি সিরাপ ও স্পার্কলিং সাইট্রাস।",
      ingredients: ["স্মোকড রোজমেরি", "ডুমুর সিরাপ", "কমলার রস", "স্পার্কলিং ওয়াটার"],
      portions: [{ label: "সিঙ্গেল গ্লাস", priceDelta: 0 }],
      image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "blood-orange-botanical-spritz",
      name: "ব্লাড অরেঞ্জ ও সেজ বোটানিক্যাল স্প্রিটজ",
      category: "Drinks",
      price: 360,
      rating: 4.8,
      reviews: 96,
      badge: null,
      featured: false,
      available: true,
      prepTime: "৪ মিনিট",
      calories: "১২০ ক্যালোরি",
      shortDesc: "তাজা মাল্টা ও ব্লাড অরেঞ্জের রস, গার্ডেন সেজ ও ঠান্ডা স্পার্কলিং টনিক।",
      fullDesc: "গরমের দিনে দারুণ রিফ্রেশিং—টাটকা কমলা, তাজা পুদিনা ও সেজ পাতার ফ্লেভারে তৈরি সতেজ স্প্রিটজ।",
      ingredients: ["ব্লাড অরেঞ্জ জুস", "তাজা সেজ পাতা", "বোটানিক্যাল টনিক", "মাল্টার স্লাইস"],
      portions: [{ label: "সিঙ্গেল গ্লাস", priceDelta: 0 }],
      image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80"
    }
  ],

  offers: [
    {
      title: "শেফের ৩-কোর্স সানসেট টেস্টিং মেনু",
      discount: "২০% ছাড়",
      description: "প্রতি রবি থেকে বৃহস্পতিবার বিকেল ৫টা থেকে সন্ধ্যা ৬:৩০ পর্যন্ত স্টার্টার, উড-ফায়ার্ড মেইন কোর্স এবং ডেজার্টে পান বিশেষ ছাড়।",
      ctaText: "টেবিল বুক করুন",
      ctaLink: "reservation.html",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "উইকএন্ড উড-ফায়ার্ড ফিস্ট",
      discount: "৳৫০০ ছাড়",
      description: "অনলাইন অর্ডারে ন্যূনতম ৳২,০০০-এর খাবারে চেকআউটে EMBER500 প্রোমো কোড ব্যবহার করে পান ৳৫০০ তাৎক্ষণিক ছাড়!",
      ctaText: "অনলাইন অর্ডার",
      ctaLink: "menu.html",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "স্টেক অ্যান্ড মকটেল বুধবার",
      discount: "ফ্রি মকটেল",
      description: "প্রতি বুধবার সন্ধ্যায় আমাদের ৩৫-দিন ড্রাই-এজড রিবআই স্টেকের সাথে পাচ্ছেন একটি সিগনেচার স্মোকড রোজমেরি মকটেল একদম ফ্রি।",
      ctaText: "বুধবারের জন্য বুক করুন",
      ctaLink: "reservation.html",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
    }
  ],

  testimonials: [
    {
      name: "তাসনিম আহমেদ",
      role: "ফুড ক্রিটিক, ঢাকা ফুডিজ",
      rating: 5,
      quote: "ঢাকার মধ্যে এত চমৎকার উড-ফায়ার্ড স্টেক ও খাঁটি সাওয়ারডো পিৎজা খুব কমই পাওয়া যায়। এখানকার রিবআই স্টেক আর লবস্টার পাস্তা সত্যিই অসাধারণ!",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "রাফসান চৌধুরী",
      role: "নিয়মিত অতিথি, বনানী",
      rating: 5,
      quote: "আমাদের অ্যানিভার্সারি ডিনার এখানেই করেছিলাম। প্রাইভেট অ্যালকোভের পরিবেশ, স্মোকড রোজমেরি মকটেল এবং বার্ন্ট চিজকেক—সবকিছুই ছিল নিখুঁত।",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "নুসরাত জাহান",
      role: "ফুড ফটোগ্রাফার",
      rating: 5,
      quote: "রেস্তোরাঁয় বসে খাওয়ার মতোই এদের হোম ডেলিভারির মানও দুর্দান্ত। ট্রাফল মাশরুম পিৎজা গরম ও মচমচে অবস্থায় বাসায় পৌঁছে যায়।",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "ফারহান সাদিক",
      role: "কর্পোরেট এক্সিকিউটিভ, গুলশান",
      rating: 5,
      quote: "ক্লায়েন্ট মিটিং কিংবা ফ্যামিলি ডিনার—দুইয়ের জন্যই বনানীর সেরা জায়গা। স্টাফদের ব্যবহার অত্যন্ত ভদ্র এবং প্রতিটি খাবারের মান দারুণ।",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "মেহজাবিন করিম",
      role: "ইন্টেরিয়র আর্কিটেক্ট",
      rating: 5,
      quote: "মৃদু আলো, ওয়ালনাট কাঠের টেবিল আর ওপেন হার্থ কিচেন—পুরো ডাইনিং রুমের অন্দরসজ্জা ভীষণ উষ্ণ ও আভিজাত্যপূর্ণ।",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "আরিফুর রহমান",
      role: "উইকএন্ড রেগুলার",
      rating: 5,
      quote: "এমবার ডাবল বিফ স্ম্যাশ বার্গার আর ব্লাড অরেঞ্জ স্প্রিটজের জুটি অতুলনীয়। শুক্রবার রাতের ভিড়েও সার্ভিস ছিল খুব দ্রুত ও শান্ত।",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "তানজিলা হক",
      role: "পেস্ট্রি প্রেমী",
      rating: 5,
      quote: "সান সেবাস্তিয়ান বার্ন্ট চিজকেক না খেয়ে ফিরবেন না! ওপরের ক্যারামেলাইজড ক্রাস্ট আর ভেতরের ক্রিমি স্বাদ মুখে লেগে থাকে।",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "সাদমান সাকিব",
      role: "প্রাইভেট ইভেন্ট হোস্ট",
      rating: 5,
      quote: "গ্লাসহাউস অ্যালকোভে ২০ জনের কর্পোরেট ডিনার আয়োজন করেছিলাম। কাস্টম মেনু ও সবার আতিথেয়তায় সবাই মুগ্ধ হয়েছে।",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80"
    }
  ],

  team: [
    {
      name: "শেফ জুবায়ের আহমেদ",
      role: "এক্সিকিউটিভ শেফ ও সহ-প্রতিষ্ঠাতা",
      bio: "মালয়েশিয়া ও ইউরোপে ১৬ বছরের অভিজ্ঞতাসম্পন্ন শেফ জুবায়ের লাইভ-ফায়ার কুকিং ও খাঁটি স্থানীয় উপাদানের সমন্বয়ে প্রতিটি পদ তৈরি করেন।",
      image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=700&q=80"
    },
    {
      name: "শেফ সামিয়া রহমান",
      role: "হেড অব পেস্ট্রি অ্যান্ড বেকারি",
      bio: "৭২-ঘণ্টার সাওয়ারডো ফার্মেন্টেশন ও আন্তর্জাতিক মানের আর্টিজান ডেজার্ট তৈরিতে সামিয়া আমাদের কিচেনের মূল কারিগর।",
      image: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=700&q=80"
    },
    {
      name: "তানভীর হাসান",
      role: "বেভারেজ ডিরেক্টর",
      bio: "তাজা হার্বস, দেশি ফল ও বোটানিক্যাল উপাদান দিয়ে তৈরি রিফ্রেশিং জিরো-প্রুফ মকটেল ও স্পেশালিটি কফি প্রোগ্রামের তত্ত্বাবধায়ক।",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=700&q=80"
    }
  ],

  gallery: [
    { id: 1, category: "Food", title: "৩৫-দিন ড্রাই-এজড রিবআই", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80" },
    { id: 2, category: "Interior", title: "ক্যান্ডেললিট মেইন ডাইনিং রুম", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80" },
    { id: 3, category: "Food", title: "উড-ফায়ার্ড সাওয়ারডো পিৎজা", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80" },
    { id: 4, category: "Chef & Kitchen", title: "ওপেন হার্থ প্লেটিং", image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80" },
    { id: 5, category: "Interior", title: "ক্রাফট মকটেল লাউঞ্জ", image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=80" },
    { id: 6, category: "Food", title: "লবস্টার তাগলিওলিনি পাস্তা", image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80" },
    { id: 7, category: "Events", title: "প্রাইভেট শেফস টেবিল", image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80" },
    { id: 8, category: "Exterior", title: "বনানী ইভিনিং টেরেস", image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80" },
    { id: 9, category: "Chef & Kitchen", title: "তাজা পাস্তা তৈরি", image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80" },
    { id: 10, category: "Food", title: "সান সেবাস্তিয়ান চিজকেক", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80" },
    { id: 11, category: "Events", title: "কর্পোরেট ও ফ্যামিলি ডিনার", image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=80" },
    { id: 12, category: "Exterior", title: "রোড ১১ এন্ট্রান্স", image: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80" }
  ],

  blogs: [
    {
      id: "art-of-white-oak-cooking",
      title: "কাঠের আগুনে রান্নার শিল্পকলা: কেন আমাদের কিচেন আলাদা",
      category: "কিচেনের গল্প",
      date: "১৮ নভেম্বর, ২০২৬",
      readTime: "৫ মিনিট পাঠ",
      author: "শেফ জুবায়ের আহমেদ",
      authorRole: "এক্সিকিউটিভ শেফ",
      featured: true,
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80",
      excerpt: "গ্যাসের চুলার বদলে সিজনড কাঠের কয়লায় রান্না কীভাবে প্রতিটি স্টেক ও সবজির প্রাকৃতিক স্বাদকে বহুগুণ বাড়িয়ে তোলে।",
      content: `
        <p>এমবার অ্যান্ড সেজ শুরু করার সময় আমাদের প্রথম লক্ষ্য ছিল—আগুন যেন স্টিলের আড়ালে লুকিয়ে না থাকে, বরং ডাইনিং রুমের প্রাণকেন্দ্র হয়ে ওঠে।</p>
        <p>কাঠের কয়লায় রান্নার জন্য প্রয়োজন ধৈর্য, অভিজ্ঞতা এবং নিখুঁত তাপমাত্রার জ্ঞান। সার্ভিসের শুরুতে তীব্র আঁচে আমাদের ৭২-ঘণ্টার সাওয়ারডো পিৎজা মাত্র ৯০ সেকেন্ডে বেক হয়। আর এরপর লাল আভার স্থির তাপে ৩৫-দিন ড্রাই-এজড রিবআই স্টেক নিখুঁতভাবে সিয়ার করা হয়।</p>
        <h3>স্বাদকে ঢেকে না দিয়ে ফুটিয়ে তোলা</h3>
        <p>লাইভ-ফায়ার কুকিংয়ের উদ্দেশ্য কখনোই ভারী ধোঁয়া দিয়ে খাবারের আসল স্বাদ ঢেকে দেওয়া নয়; বরং হালকা পোড়া সুবাসের মাধ্যমে ডুমুর, সিবাস মাছ কিংবা স্টেক—প্রতিটি উপাদানের নিজস্ব স্বাদকে উজ্জ্বল করা।</p>
      `
    },
    {
      id: "72-hour-sourdough-secret",
      title: "আমাদের ৭২-ঘণ্টার সাওয়ারডো ফার্মেন্টেশনের রহস্য",
      category: "শেফের রেসিপি",
      date: "১০ নভেম্বর, ২০২৬",
      readTime: "৪ মিনিট পাঠ",
      author: "শেফ সামিয়া রহমান",
      authorRole: "হেড অব পেস্ট্রি অ্যান্ড বেকারি",
      featured: false,
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
      excerpt: "সময়, ওয়াইল্ড ইস্ট এবং প্রিমিয়াম ময়দা: কীভাবে আমাদের পিৎজা ক্রাস্ট এত হালকা ও মচমচে হয়।",
      content: `
        <p>ভালো রুটি বা পিৎজা কখনোই তাড়াহুড়ো করে তৈরি হয় না। আমাদের হাউস লেভেইন স্টার্টার অর্গানিক টাইপ-০০ ময়দার সাথে মিশিয়ে টানা ৭২ ঘণ্টা ঠান্ডা তাপমাত্রায় ফার্মেন্ট করা হয়।</p>
        <p>এই তিন দিনে প্রাকৃতিক এনজাইম জটিল স্টার্চ ভেঙে ডো-কে হালকা ও সহজপাচ্য করে তোলে। ফলে ৮৫০° ফারেনহাইট ওভেনে বেক করলে বাইরে হয় দারুণ মচমচে এবং ভেতরটা থাকে নরম ও তুলতুলে।</p>
      `
    },
    {
      id: "autumn-harvest-foraging",
      title: "দেশীয় খামার থেকে সরাসরি আমাদের কিচেনে",
      category: "তাজা উপাদান",
      date: "২৯ অক্টোবর, ২০২৬",
      readTime: "৬ মিনিট পাঠ",
      author: "শেফ জুবায়ের আহমেদ",
      authorRole: "এক্সিকিউটিভ শেফ",
      featured: false,
      image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80",
      excerpt: "গাজীপুর ও মানিকগঞ্জের অর্গানিক খামার থেকে প্রতিদিন কীভাবে তাজা শাকসবজি, মৌসুমি ফল ও সুন্দরবনের মধু আমাদের রান্নাঘরে আসে।",
      content: `
        <p>প্রতিদিন সকালে অর্গানিক খামার থেকে টাটকা গাজর, রকেট পাতা, চেরি টমেটো এবং মৌসুমি সবজি আমাদের বনানীর কিচেনে পৌঁছায়।</p>
        <p>ঋতু পরিবর্তনের সাথে সাথে মেনুতে নতুনত্ব আনার ফলে অতিথিরা সবসময় বছরের সেরা সময়ের তাজা স্বাদ উপভোগ করতে পারেন।</p>
      `
    },
    {
      id: "botanical-cocktails-guide",
      title: "বোটানিক্যাল মিক্সোলজি: হার্বস ও ফলের রিফ্রেশিং জুটি",
      category: "খাবার ও স্বাদ",
      date: "১৮ অক্টোবর, ২০২৬",
      readTime: "৪ মিনিট পাঠ",
      author: "তানভীর হাসান",
      authorRole: "বেভারেজ ডিরেক্টর",
      featured: false,
      image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=80",
      excerpt: "গার্ডেন সেজ, টর্চড রোজমেরি ও তাজা সাইট্রাস কীভাবে আমাদের জিরো-প্রুফ মকটেলগুলোকে অনন্য করে তোলে।",
      content: `
        <p>আমাদের বেভারেজ কাউন্টারে তাজা হার্বস ও মসলার গুরুত্ব অপরিসীম। প্রতিটি মকটেল তৈরি হয় টক, মিষ্টি ও অ্যারোমার নিখুঁত ভারসাম্য রেখে।</p>
        <p>স্মোকড রোজমেরি ও ডুমুর মকটেলে তাজা রোজমেরি পাতার ধোঁয়া আমাদের উড-ফায়ার্ড খাবারের সাথে দারুণ মানিয়ে যায়।</p>
      `
    },
    {
      id: "perfect-date-night-pairing",
      title: "নিখুঁত ৩-কোর্স ডিনার ও ড্রিংক পেয়ারিং গাইড",
      category: "খাবার ও স্বাদ",
      date: "০৫ অক্টোবর, ২০২৬",
      readTime: "৫ মিনিট পাঠ",
      author: "তানভীর হাসান",
      authorRole: "বেভারেজ ডিরেক্টর",
      featured: false,
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=80",
      excerpt: "স্টার্টার হিসেবে বুরাতা থেকে শুরু করে মেইন কোর্সে ড্রাই-এজড স্টেক—কোন খাবারের সাথে কোন পানীয় সেরা জমবে?",
      content: `
        <p>ভালো পেয়ারিংয়ের মূল সূত্র হলো টেক্সচার ও স্বাদের ভারসাম্য। ক্রেমি বুরাতার সাথে ব্লাড অরেঞ্জ স্প্রিটজ এবং ড্রাই-এজড স্টেকের সাথে স্মোকড রোজমেরি মকটেল এক কথায় অনবদ্য।</p>
      `
    },
    {
      id: "hosting-private-celebrations",
      title: "এমবার অ্যান্ড সেজ-এ প্রাইভেট পার্টি ও কর্পোরেট ডিনার",
      category: "ইভেন্ট",
      date: "২২ সেপ্টেম্বর, ২০২৬",
      readTime: "৪ মিনিট পাঠ",
      author: "তাসনিম আহমেদ",
      authorRole: "হসপিটালিটি লিড",
      featured: false,
      image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80",
      excerpt: "জন্মদিন, অ্যানিভার্সারি বা কর্পোরেট গেট-টুগেদার—আমাদের গ্লাসহাউস প্রাইভেট অ্যালকোভের বিশেষ আয়োজন সম্পর্কে জানুন।",
      content: `
        <p>প্রিয়জন বা সহকর্মীদের সাথে দীর্ঘ টেবিলে বসে খাবার উপভোগ করার আনন্দই আলাদা। আমাদের গ্লাসহাউস অ্যালকোভে ২৪ জন পর্যন্ত অতিথির জন্য কাস্টম মেনু ও ডেডিকেটেড সার্ভিসের ব্যবস্থা রয়েছে।</p>
      `
    }
  ],

  seatingZones: [
    {
      id: "মেইন ডাইনিং রুম",
      title: "মেইন ডাইনিং রুম",
      capacity: "১ – ৮ জন অতিথি",
      ambiance: "মৃদু আলো, ওয়ালনাট টেবিল ও আরামদায়ক ভেলভেট সোফা",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "ওপেন-হার্থ শেফস কাউন্টার",
      title: "শেফস হার্থ কাউন্টার",
      capacity: "১ – ৪ জন অতিথি",
      ambiance: "লাইভ-ফায়ার কিচেনে রান্নার সরাসরি অভিজ্ঞতা",
      image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "বনানী ইভিনিং টেরেস",
      title: "বনানী ওপেন টেরেস",
      capacity: "২ – ৬ জন অতিথি",
      ambiance: "লণ্ঠনের আলোয় খোলা আকাশের নিচে ডাইনিং",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "গ্লাসহাউস প্রাইভেট অ্যালকোভ",
      title: "গ্লাসহাউস প্রাইভেট অ্যালকোভ",
      capacity: "৮ – ২৪ জন অতিথি",
      ambiance: "ফ্যামিলি ও কর্পোরেট উদযাপনের জন্য সেমি-প্রাইভেট স্পেস",
      image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=600&q=80"
    }
  ],

  faqs: [
    {
      q: "রেস্তোরাঁ খোলা থাকার সময়সূচি কী?",
      a: "রবিবার থেকে বৃহস্পতিবার দুপুর ১২:০০ থেকে রাত ১০:৩০ পর্যন্ত এবং শুক্রবার ও শনিবার দুপুর ১২:০০ থেকে রাত ১১:৩০ পর্যন্ত আমাদের রেস্তোরাঁ খোলা থাকে।"
    },
    {
      q: "আপনারা কি হোম ডেলিভারি ও টেকঅ্যাওয়ে সুবিধা দেন?",
      a: "জি, হ্যাঁ! আমাদের অনলাইন অর্ডার পেজ থেকে ঢাকা শহরের নির্দিষ্ট এলাকায় দ্রুত হোম ডেলিভারি অথবা রেস্তোরাঁ থেকে সরাসরি টেকঅ্যাওয়ে অর্ডার করতে পারবেন।"
    },
    {
      q: "আপনাদের সব খাবার কি হালাল?",
      a: "অবশ্যই। আমাদের প্রতিটি মাংস ও উপাদান ১০০% হালাল এবং আমরা সম্পূর্ণ অ্যালকোহল-মুক্ত পরিবেশে খাবার ও পানীয় পরিবেশন করি।"
    },
    {
      q: "অনলাইনে কি টেবিল বুক করা যায়?",
      a: "হ্যাঁ, রিজার্ভেশন পেজ থেকে ইনডোর ডাইনিং, ওপেন টেরেস বা প্রাইভেট অ্যালকোভের জন্য সহজেই টেবিল বুক করতে পারবেন। ১০ জনের বেশি অতিথির জন্য অনুগ্রহ করে সরাসরি কল করুন।"
    },
    {
      q: "ভেজিটেরিয়ান ও স্পাইসি খাবারের অপশন আছে কি?",
      a: "জি, আমাদের উড-রোস্টেড বুরাতা, হারিসা ফুলকপি স্টেক, মার্গেরিটা পিৎজা ও পোর্টোবেলো বার্গার সম্পূর্ণ ভেজিটেরিয়ান। এছাড়া মেনুতে ডায়েটারি ফিল্টার ব্যবহার করে সহজেই পছন্দের খাবার খুঁজতে পারবেন।"
    },
    {
      q: "পেমেন্টের কী কী মাধ্যম গ্রহণ করা হয়?",
      a: "রেস্তোরাঁয় ও অনলাইন অর্ডারে বিকাশ (bKash), নগদ (Nagad), রকেট (Rocket), ভিসা/মাস্টারকার্ড এবং ক্যাশ অন ডেলিভারি (COD) সুবিধা রয়েছে।"
    }
  ]
};

(function enrichMenuMetadata() {
  const metaMap = {
    "charred-burrata-heirloom": { dietary: ["Vegetarian"], pairingId: "blood-orange-botanical-spritz", pairingNote: "ব্লাড অরেঞ্জ ও সেজের টক-মিষ্টি ফ্লেভার ক্রেমি বুরাতার স্বাদ আরও বাড়িয়ে দেয়।" },
    "crispy-artichoke-aioli": { dietary: ["Vegetarian"], pairingId: "blood-orange-botanical-spritz", pairingNote: "সাইট্রাস বোটানিক্যাল স্প্রিটজ মচমচে আর্টিচোকের সাথে দারুণ মানায়।" },
    "steak-tartare-brioche": { dietary: [], pairingId: "smoked-rosemary-old-fashioned", pairingNote: "স্মোকড রোজমেরি মকটেল প্রাইম টেন্ডারলয়েনের রিচ স্বাদকে পরিপূর্ণ করে।" },
    "oak-grilled-ribeye": { dietary: ["Gluten-Free"], pairingId: "smoked-rosemary-old-fashioned", pairingNote: "কাঠের আঁচে গ্রিলড রিবআই স্টেকের সাথে স্মোকড রোজমেরি ও ডুমুর মকটেল একদম সেরা জুটি।" },
    "herb-roasted-chicken": { dietary: ["Gluten-Free"], pairingId: "blood-orange-botanical-spritz", pairingNote: "স্প্রিটজের তাজা সেজ ও লেবুর ফ্লেভার রোস্টেড চিকেনের হার্বসের সাথে মিশে যায়।" },
    "braised-short-rib": { dietary: ["Gluten-Free"], pairingId: "smoked-rosemary-old-fashioned", pairingNote: "এস্প্রেসো-ব্রেইজড শর্ট রিবের সাথে ডুমুর-দারুচিনির মকটেল অনবদ্য।" },
    "roasted-cauliflower-steak": { dietary: ["Vegan", "Gluten-Free", "Spicy"], pairingId: "blood-orange-botanical-spritz", pairingNote: "ঠান্ডা ব্লাড অরেঞ্জ স্প্রিটজ স্মোকি হারিসার ঝালকে ভারসাম্য দেয়।" },
    "truffle-wild-mushroom-pizza": { dietary: ["Vegetarian"], pairingId: "smoked-rosemary-old-fashioned", pairingNote: "ওয়াইল্ড মাশরুম ও ট্রাফলের অ্যারোমার সাথে রোজমেরির ধোঁয়া দারুণ জমে।" },
    "hot-honey-soppressata-pizza": { dietary: ["Spicy"], pairingId: "blood-orange-botanical-spritz", pairingNote: "ঝাল-মিষ্টি হট হানি পিৎজার সাথে রিফ্রেশিং সাইট্রাস স্প্রিটজ চমৎকার।" },
    "margherita-bufala-pizza": { dietary: ["Vegetarian"], pairingId: "blood-orange-botanical-spritz", pairingNote: "তাজা বেসিল ও মোজারেলা পিৎজার সাথে বোটানিক্যাল স্প্রিটজ দারুণ হালকা ও সতেজ।" },
    "wagyu-ember-burger": { dietary: [], pairingId: "smoked-rosemary-old-fashioned", pairingNote: "জুসি ডাবল বিফ স্ম্যাশ বার্গারের সাথে স্মোকড রোজমেরি মকটেল ক্লাসিক কম্বো।" },
    "crispy-buttermilk-chicken-burger": { dietary: [], pairingId: "blood-orange-botanical-spritz", pairingNote: "স্পার্কলিং সাইট্রাস ক্রিস্পি চিকেনের স্বাদকে আরও সতেজ করে।" },
    "smoked-portobello-burger": { dietary: ["Vegetarian"], pairingId: "blood-orange-botanical-spritz", pairingNote: "হালৌমি ও পোর্টোবেলোর সাথে হার্বাল স্প্রিটজ দারুণ মানানসই।" },
    "lobster-saffron-tagliolini": { dietary: [], pairingId: "blood-orange-botanical-spritz", pairingNote: "জাফরান ও লবস্টারের মিষ্টি স্বাদের সাথে ব্লাড অরেঞ্জ স্প্রিটজ অতুলনীয়।" },
    "cacio-e-pepe-tonnarelli": { dietary: ["Vegetarian"], pairingId: "smoked-rosemary-old-fashioned", pairingNote: "গোলমরিচ ও পেকোরিনো চিজের পাস্তার সাথে স্পাইসড মকটেল দারুণ জমে।" },
    "wild-boar-ragu-pappardelle": { dietary: [], pairingId: "smoked-rosemary-old-fashioned", pairingNote: "ধীর আঁচে রান্না করা বিফ রাগু পাস্তার সাথে স্মোকি মকটেল চমৎকার।" },
    "pan-seared-king-salmon": { dietary: ["Gluten-Free"], pairingId: "blood-orange-botanical-spritz", pairingNote: "লেবু ও কমলার ফ্লেভার ক্রিস্পি স্যামনের সাথে দারুণ ভারসাম্য তৈরি করে।" },
    "grilled-mediterranean-branzino": { dietary: ["Gluten-Free"], pairingId: "blood-orange-botanical-spritz", pairingNote: "গ্রিল্ড সিবাস মাছের সাথে বোটানিক্যাল স্প্রিটজ একদম পারফেক্ট।" },
    "seared-sea-scallops": { dietary: ["Gluten-Free"], pairingId: "blood-orange-botanical-spritz", pairingNote: "সুইট কর্ন রিসোটো ও স্ক্যালপসের সাথে ঠান্ডা স্প্রিটজ অসাধারণ।" },
    "burnt-basque-cheesecake": { dietary: ["Vegetarian", "Gluten-Free"], pairingId: "smoked-rosemary-old-fashioned", pairingNote: "ক্যারামেলাইজড চিজকেকের সাথে ডুমুর-রোজমেরি মকটেল দারুণ ফিনিশিং।" },
    "dark-chocolate-torte": { dietary: ["Vegetarian", "Gluten-Free"], pairingId: "smoked-rosemary-old-fashioned", pairingNote: "৭০% ডার্ক চকলেটের সাথে রোজমেরি ও কমলার ফ্লেভার একদম ক্লাসিক।" },
    "espresso-mascarpone-tiramisu": { dietary: ["Vegetarian"], pairingId: "smoked-rosemary-old-fashioned", pairingNote: "এস্প্রেসো তিরামিসুর সাথে স্পাইসড মকটেল দারুণ মানায়।" },
    "smoked-rosemary-old-fashioned": { dietary: ["Vegan", "Gluten-Free"], pairingId: "burnt-basque-cheesecake", pairingNote: "আমাদের সান সেবাস্তিয়ান বার্ন্ট চিজকেকের সাথে উপভোগ করুন।" },
    "blood-orange-botanical-spritz": { dietary: ["Vegan", "Gluten-Free"], pairingId: "charred-burrata-heirloom", pairingNote: "উড-রোস্টেড বুরাতা ও ডুমুরের সাথে অ্যাপেটাইজার হিসেবে দারুণ।" }
  };

  window.RESTAURANT_DATA.menuItems.forEach((item) => {
    const meta = metaMap[item.id] || { dietary: [] };
    item.dietary = meta.dietary;
    item.pairingId = meta.pairingId || null;
    item.pairingNote = meta.pairingNote || "";
  });
})();
