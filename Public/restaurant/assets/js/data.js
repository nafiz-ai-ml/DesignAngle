/* ==========================================================================
   EMBER & SAGE — Restaurant Data Store
   Menu Items (24), Categories, Offers, Testimonials, Team, Gallery, Blog (8), FAQ
   ========================================================================== */

window.RESTAURANT_DATA = {
  brand: {
    name: "Ember & Sage",
    subtitle: "Kitchen & Bar",
    tagline: "Wood-Fired Craft. Seasonal Soul.",
    address: "148 Crosby Street, SoHo, New York, NY 10012",
    phone: "(212) 555-0184",
    email: "hello@emberandsage.com",
    hours: {
      weekdays: "Mon – Thu: 11:30 AM – 10:00 PM",
      weekends: "Fri – Sat: 11:30 AM – 11:30 PM",
      sunday: "Sun: 11:00 AM – 9:30 PM"
    }
  },

  categories: [
    { name: "Starters", count: "3 Dishes", image: "https://images.unsplash.com/photo-1541014741259-de529411b96a?auto=format&fit=crop&w=700&q=80" },
    { name: "Main Course", count: "4 Dishes", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80" },
    { name: "Pizza", count: "3 Dishes", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80" },
    { name: "Burgers", count: "3 Dishes", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80" },
    { name: "Pasta", count: "3 Dishes", image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=700&q=80" },
    { name: "Seafood", count: "3 Dishes", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=700&q=80" },
    { name: "Desserts", count: "3 Dishes", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=700&q=80" },
    { name: "Drinks", count: "2 Drinks", image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=700&q=80" }
  ],

  menuItems: [
    // STARTERS (3)
    {
      id: "charred-burrata-heirloom",
      name: "Wood-Roasted Burrata & Heirloom Fig",
      category: "Starters",
      price: 18.00,
      rating: 4.9,
      reviews: 142,
      badge: "Bestseller",
      featured: true,
      available: true,
      prepTime: "12 mins",
      calories: "410 kcal",
      shortDesc: "Creamy Pugliese burrata with charred black mission figs, aged balsamic, toasted pistachios, and sourdough.",
      fullDesc: "Our signature starter pairs hand-pulled Pugliese burrata with sweet black mission figs lightly blistered over white oak embers. Finished with 12-year Modena balsamic glaze, crushed Sicilian pistachios, flaky Maldon sea salt, and warm hearth-grilled sourdough.",
      ingredients: ["Pugliese Burrata", "Black Mission Figs", "Aged Balsamic", "Sicilian Pistachios", "Wild Arugula", "Hearth Sourdough"],
      portions: [{ label: "Standard (For 1–2)", priceDelta: 0 }, { label: "Sharing Board (For 3–4)", priceDelta: 12 }],
      image: "https://images.unsplash.com/photo-1541014741259-de529411b96a?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "crispy-artichoke-aioli",
      name: "Crispy Roman Artichokes",
      category: "Starters",
      price: 15.50,
      rating: 4.7,
      reviews: 89,
      badge: null,
      featured: false,
      available: true,
      prepTime: "14 mins",
      calories: "340 kcal",
      shortDesc: "Flash-fried baby artichokes served with preserved lemon saffron aioli and shaved Parmigiano.",
      fullDesc: "Tender baby artichokes trimmed to the heart, lightly dusted in semolina and fried until crisp and golden. Served alongside house-whipped saffron and preserved Meyer lemon aioli, fresh parsley, and aged Parmigiano-Reggiano.",
      ingredients: ["Baby Artichokes", "Preserved Lemon", "Saffron Aioli", "Parmigiano-Reggiano", "Flat-Leaf Parsley"],
      portions: [{ label: "Regular", priceDelta: 0 }, { label: "Large", priceDelta: 6 }],
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "steak-tartare-brioche",
      name: "Hand-Cut Prime Beef Tartare",
      category: "Starters",
      price: 21.00,
      rating: 4.8,
      reviews: 104,
      badge: "Chef's Pick",
      featured: false,
      available: true,
      prepTime: "10 mins",
      calories: "390 kcal",
      shortDesc: "Prime tenderloin minced to order with cured egg yolk, caper berries, shallots, and charred brioche.",
      fullDesc: "Hand-diced 28-day aged prime beef tenderloin dressed with Dijon mustard, crisp shallots, pickled mustard seeds, and cold-pressed olive oil. Topped with a confit egg yolk and served with toasted butter brioche soldiers.",
      ingredients: ["Prime Tenderloin", "Confit Egg Yolk", "Caper Berries", "Pickled Mustard Seed", "Toasted Brioche"],
      portions: [{ label: "Regular", priceDelta: 0 }],
      image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=800&q=80"
    },

    // MAIN COURSE (4)
    {
      id: "oak-grilled-ribeye",
      name: "35-Day Dry-Aged Oak Ribeye",
      category: "Main Course",
      price: 48.00,
      rating: 4.9,
      reviews: 218,
      badge: "Bestseller",
      featured: true,
      available: true,
      prepTime: "24 mins",
      calories: "820 kcal",
      shortDesc: "14oz prime ribeye seared over white oak with smoked bone marrow butter, charred broccolini, and jus.",
      fullDesc: "Sourced from heritage pasture-raised cattle and dry-aged for 35 days in-house. Seared over blazing white oak embers for a deep crust, basted with thyme and roasted garlic, and finished with whipped bone marrow butter and red wine jus.",
      ingredients: ["14oz Dry-Aged Ribeye", "Bone Marrow Butter", "Charred Broccolini", "Confit Shallots", "Cabernet Jus"],
      portions: [{ label: "14oz Classic Cut", priceDelta: 0 }, { label: "18oz Bone-In Reserve", priceDelta: 14 }],
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "herb-roasted-chicken",
      name: "Sage & Cider Half Roasted Chicken",
      category: "Main Course",
      price: 29.00,
      rating: 4.8,
      reviews: 156,
      badge: "Popular",
      featured: true,
      available: true,
      prepTime: "22 mins",
      calories: "640 kcal",
      shortDesc: "Pasture-raised half chicken brined in apple cider with crispy skin, parsnip purée, and sage pan gravy.",
      fullDesc: "Brined for 24 hours in Hudson Valley apple cider, black peppercorns, and fresh sage, then roasted in our brick oven until the skin is shattering crisp. Plated over silky parsnip purée with roasted heirloom carrots and pan jus.",
      ingredients: ["Half Heritage Chicken", "Apple Cider Brine", "Parsnip Purée", "Heirloom Carrots", "Fresh Sage"],
      portions: [{ label: "Half Chicken", priceDelta: 0 }, { label: "Whole Sharing Bird", priceDelta: 22 }],
      image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "braised-short-rib",
      name: "Espresso-Braised Beef Short Rib",
      category: "Main Course",
      price: 39.00,
      rating: 4.9,
      reviews: 134,
      badge: "Chef's Pick",
      featured: false,
      available: true,
      prepTime: "18 mins",
      calories: "760 kcal",
      shortDesc: "12-hour slow-braised short rib over smoked cheddar polenta with crispy gremolata.",
      fullDesc: "Slow-braised overnight in dark roast espresso, stout, and mirepoix until fork-tender. Served atop creamy Vermont smoked cheddar polenta and brightened with citrus-parsley gremolata.",
      ingredients: ["Beef Short Rib", "Espresso Demi-Glace", "Smoked Cheddar Polenta", "Lemon Gremolata"],
      portions: [{ label: "Standard Portion", priceDelta: 0 }],
      image: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "roasted-cauliflower-steak",
      name: "Harissa & Tahini Cauliflower Steak",
      category: "Main Course",
      price: 24.00,
      rating: 4.7,
      reviews: 78,
      badge: null,
      featured: false,
      available: true,
      prepTime: "18 mins",
      calories: "460 kcal",
      shortDesc: "Charred cauliflower steak glazed in rose harissa over whipped lemon tahini and pomegranate.",
      fullDesc: "Thick-cut organic cauliflower seared in cast iron and roasted with smoky rose harissa. Served over velvety lemon-garlic tahini, toasted pine nuts, pomegranate jewels, and fresh mint.",
      ingredients: ["Organic Cauliflower", "Rose Harissa", "Lemon Tahini", "Pomegranate", "Toasted Pine Nuts", "Mint"],
      portions: [{ label: "Main Plate", priceDelta: 0 }],
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80"
    },

    // PIZZA (3)
    {
      id: "truffle-wild-mushroom-pizza",
      name: "Black Truffle & Wild Mushroom Pizza",
      category: "Pizza",
      price: 24.50,
      rating: 4.9,
      reviews: 192,
      badge: "Bestseller",
      featured: true,
      available: true,
      prepTime: "15 mins",
      calories: "680 kcal",
      shortDesc: "72-hour sourdough crust with roasted chanterelles, fontina, thyme, and shaved black truffle.",
      fullDesc: "Hand-stretched 72-hour naturally leavened sourdough baked at 850°F in our wood-fired oven. Topped with garlic cream, roasted cremini and chanterelle mushrooms, aged fontina, fresh thyme, and aromatic black truffle oil.",
      ingredients: ["72h Sourdough", "Chanterelle Mushrooms", "Fontina Cheese", "Black Truffle", "Fresh Thyme"],
      portions: [{ label: "12-inch Artisan", priceDelta: 0 }, { label: "16-inch Sharing", priceDelta: 9 }],
      image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "hot-honey-soppressata-pizza",
      name: "Spicy Soppressata & Hot Honey Pizza",
      category: "Pizza",
      price: 23.00,
      rating: 4.8,
      reviews: 165,
      badge: "Popular",
      featured: false,
      available: true,
      prepTime: "14 mins",
      calories: "720 kcal",
      shortDesc: "San Marzano tomato base, fior di latte, crisp Calabrian soppressata, and wildflower chili honey.",
      fullDesc: "Crushed DOP San Marzano tomatoes, fresh fior di latte mozzarella, thinly sliced spicy soppressata that curls and crisps in the hearth, finished with house-infused Calabrian chili wildflower honey.",
      ingredients: ["San Marzano Tomato", "Fior di Latte", "Spicy Soppressata", "Calabrian Chili Honey", "Basil"],
      portions: [{ label: "12-inch Artisan", priceDelta: 0 }, { label: "16-inch Sharing", priceDelta: 9 }],
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "margherita-bufala-pizza",
      name: "Classic Margherita di Bufala",
      category: "Pizza",
      price: 19.50,
      rating: 4.8,
      reviews: 141,
      badge: null,
      featured: false,
      available: true,
      prepTime: "12 mins",
      calories: "590 kcal",
      shortDesc: "Wood-fired sourdough, crushed San Marzano tomatoes, buffalo mozzarella, basil, and EVOO.",
      fullDesc: "The purest expression of our hearth oven: tangy, blistered sourdough topped with sweet San Marzano tomatoes, creamy mozzarella di bufala, torn sweet basil, and cold-pressed Sicilian olive oil.",
      ingredients: ["72h Sourdough", "San Marzano Tomatoes", "Buffalo Mozzarella", "Sweet Basil", "Sicilian EVOO"],
      portions: [{ label: "12-inch Artisan", priceDelta: 0 }, { label: "16-inch Sharing", priceDelta: 8 }],
      image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=80"
    },

    // BURGERS (3)
    {
      id: "wagyu-ember-burger",
      name: "Ember Wagyu Smash Burger",
      category: "Burgers",
      price: 22.00,
      rating: 4.9,
      reviews: 230,
      badge: "Bestseller",
      featured: true,
      available: true,
      prepTime: "16 mins",
      calories: "810 kcal",
      shortDesc: "Double Wagyu patties, aged Gruyère, caramelized onion jam, truffle aioli, and rosemary fries.",
      fullDesc: "Two lacy-edged American Wagyu patties seared on a seasoned flat-top, layered with melted 12-month Gruyère, slow-cooked onion jam, house pickles, and black truffle aioli on a toasted potato brioche bun. Served with rosemary-sea salt fries.",
      ingredients: ["American Wagyu Beef", "Aged Gruyère", "Onion Jam", "Truffle Aioli", "Potato Brioche", "Rosemary Fries"],
      portions: [{ label: "Double Patty + Fries", priceDelta: 0 }, { label: "Triple Patty + Fries", priceDelta: 6 }],
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "crispy-buttermilk-chicken-burger",
      name: "Buttermilk Crispy Chicken Sandwich",
      category: "Burgers",
      price: 19.00,
      rating: 4.7,
      reviews: 118,
      badge: null,
      featured: false,
      available: true,
      prepTime: "15 mins",
      calories: "740 kcal",
      shortDesc: "Spiced buttermilk chicken thigh, fennel slaw, dill pickles, and smoky maple mustard.",
      fullDesc: "Free-range chicken thigh marinated in spiced buttermilk, double-dredged for crunch, and topped with crisp fennel-apple slaw, bread-and-butter pickles, and smoky maple mustard on toasted brioche.",
      ingredients: ["Free-Range Chicken", "Fennel Slaw", "Dill Pickles", "Maple Mustard", "Brioche Bun"],
      portions: [{ label: "With Fries", priceDelta: 0 }, { label: "With Truffle Fries", priceDelta: 4 }],
      image: "https://images.unsplash.com/photo-1615297928064-24977384d0da?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "smoked-portobello-burger",
      name: "Charred Portobello & Halloumi Burger",
      category: "Burgers",
      price: 18.00,
      rating: 4.6,
      reviews: 72,
      badge: null,
      featured: false,
      available: true,
      prepTime: "14 mins",
      calories: "580 kcal",
      shortDesc: "Balsamic-glazed portobello cap, grilled halloumi, roasted red pepper, and basil pesto.",
      fullDesc: "Meaty portobello mushroom cap marinated in balsamic and rosemary, grilled alongside golden halloumi cheese, roasted red bell pepper, baby greens, and walnut-basil pesto.",
      ingredients: ["Portobello Mushroom", "Grilled Halloumi", "Roasted Red Pepper", "Basil Pesto", "Brioche Bun"],
      portions: [{ label: "With House Salad", priceDelta: 0 }, { label: "With Rosemary Fries", priceDelta: 3 }],
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80"
    },

    // PASTA (3)
    {
      id: "lobster-saffron-tagliolini",
      name: "Maine Lobster & Saffron Tagliolini",
      category: "Pasta",
      price: 34.00,
      rating: 4.9,
      reviews: 175,
      badge: "Chef's Pick",
      featured: true,
      available: true,
      prepTime: "18 mins",
      calories: "630 kcal",
      shortDesc: "Hand-cut egg tagliolini tossed with butter-poached lobster, saffron bisque, and tarragon.",
      fullDesc: "Silky house-extruded egg tagliolini coated in a velvety lobster and saffron reduction, studded with sweet Maine lobster claw and knuckle meat, blistered cherry tomatoes, and fresh French tarragon.",
      ingredients: ["Fresh Tagliolini", "Maine Lobster", "Saffron Bisque", "Cherry Tomatoes", "Tarragon"],
      portions: [{ label: "Main Portion", priceDelta: 0 }, { label: "Tasting Portion", priceDelta: -8 }],
      image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "cacio-e-pepe-tonnarelli",
      name: "Truffle Cacio e Pepe Tonnarelli",
      category: "Pasta",
      price: 24.00,
      rating: 4.8,
      reviews: 149,
      badge: "Popular",
      featured: false,
      available: true,
      prepTime: "14 mins",
      calories: "610 kcal",
      shortDesc: "Square-cut Roman pasta emulsified with aged Pecorino Romano and toasted Tellicherry pepper.",
      fullDesc: "Traditional thick-cut Roman tonnarelli tossed vigorously with pasta water, finely grated 24-month Pecorino Romano, freshly cracked Tellicherry black peppercorns, and a whisper of black truffle butter.",
      ingredients: ["Tonnarelli Pasta", "Pecorino Romano", "Tellicherry Pepper", "Truffle Butter"],
      portions: [{ label: "Main Portion", priceDelta: 0 }],
      image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "wild-boar-ragu-pappardelle",
      name: "Braised Short Rib Pappardelle",
      category: "Pasta",
      price: 27.50,
      rating: 4.8,
      reviews: 112,
      badge: null,
      featured: false,
      available: true,
      prepTime: "16 mins",
      calories: "710 kcal",
      shortDesc: "Wide ribbons of fresh pappardelle with slow-simmered red wine ragù and whipped ricotta.",
      fullDesc: "Hand-cut egg pappardelle ribbons bathed in a rich 6-hour Chianti beef ragù, topped with a quenelle of lemon-herb whipped ricotta and aged Parmigiano.",
      ingredients: ["Egg Pappardelle", "Chianti Beef Ragù", "Whipped Ricotta", "Parmigiano-Reggiano", "Rosemary"],
      portions: [{ label: "Main Portion", priceDelta: 0 }],
      image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80"
    },

    // SEAFOOD (3)
    {
      id: "pan-seared-king-salmon",
      name: "Crispy-Skin King Salmon & Fennel",
      category: "Seafood",
      price: 33.00,
      rating: 4.9,
      reviews: 164,
      badge: "Popular",
      featured: false,
      available: true,
      prepTime: "18 mins",
      calories: "540 kcal",
      shortDesc: "Wild King salmon seared crisp over braised fennel, fingerling potatoes, and champagne beurre blanc.",
      fullDesc: "Sustainably caught Pacific King salmon seared skin-side down until glassy crisp, served over caramelized baby fennel, crushed herb fingerlings, and a bright champagne-chive beurre blanc.",
      ingredients: ["Wild King Salmon", "Braised Fennel", "Fingerling Potatoes", "Champagne Beurre Blanc", "Chives"],
      portions: [{ label: "8oz Fillet", priceDelta: 0 }],
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "grilled-mediterranean-branzino",
      name: "Wood-Grilled Whole Branzino",
      category: "Seafood",
      price: 38.00,
      rating: 4.8,
      reviews: 95,
      badge: "Chef's Pick",
      featured: false,
      available: true,
      prepTime: "22 mins",
      calories: "510 kcal",
      shortDesc: "Butterflied Mediterranean sea bass grilled over olive wood with caper-lemon brown butter.",
      fullDesc: "Whole Mediterranean branzino butterflied and grilled over aromatic embers until flaky and moist. Finished with charred lemon, crispy capers, parsley, and nutty brown butter.",
      ingredients: ["Mediterranean Branzino", "Crispy Capers", "Charred Lemon", "Brown Butter", "Parsley"],
      portions: [{ label: "Whole Fish (Filleted)", priceDelta: 0 }],
      image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "seared-sea-scallops",
      name: "Dayboat Sea Scallops & Corn Risotto",
      category: "Seafood",
      price: 36.00,
      rating: 4.9,
      reviews: 121,
      badge: null,
      featured: false,
      available: true,
      prepTime: "16 mins",
      calories: "560 kcal",
      shortDesc: "Caramelized diver scallops over sweet corn risotto with crispy pancetta and basil oil.",
      fullDesc: "Dry-packed U-10 dayboat scallops seared to a golden crust, resting on creamy sweet corn and mascarpone risotto with crisp pancetta lardons and vibrant basil oil.",
      ingredients: ["U-10 Sea Scallops", "Sweet Corn Risotto", "Crispy Pancetta", "Mascarpone", "Basil Oil"],
      portions: [{ label: "4 Scallops", priceDelta: 0 }, { label: "6 Scallops", priceDelta: 11 }],
      image: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=800&q=80"
    },

    // DESSERTS (3)
    {
      id: "burnt-basque-cheesecake",
      name: "San Sebastián Burnt Cheesecake",
      category: "Desserts",
      price: 14.00,
      rating: 4.9,
      reviews: 187,
      badge: "Bestseller",
      featured: false,
      available: true,
      prepTime: "8 mins",
      calories: "490 kcal",
      shortDesc: "Caramelized crust with a molten vanilla bean center, served with macerated blackberries.",
      fullDesc: "Baked at high heat for a deeply caramelized, bittersweet top and an impossibly creamy, custard-like Madagascar vanilla center. Accompanied by red-wine macerated blackberries.",
      ingredients: ["Cream Cheese", "Madagascar Vanilla Bean", "Heavy Cream", "Blackberry Compote"],
      portions: [{ label: "Single Slice", priceDelta: 0 }],
      image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "dark-chocolate-torte",
      name: "Valrhona Dark Chocolate Espresso Torte",
      category: "Desserts",
      price: 15.00,
      rating: 4.8,
      reviews: 132,
      badge: null,
      featured: false,
      available: true,
      prepTime: "8 mins",
      calories: "520 kcal",
      shortDesc: "Flourless 70% Valrhona chocolate cake with salted caramel and crème fraîche gelato.",
      fullDesc: "Rich, fudgy flourless torte crafted with 70% Guanaja Valrhona dark chocolate and a hint of espresso, plated with sea-salt caramel drizzle and house-churned crème fraîche gelato.",
      ingredients: ["70% Valrhona Chocolate", "Espresso", "Salted Caramel", "Crème Fraîche Gelato"],
      portions: [{ label: "Single Slice", priceDelta: 0 }],
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "espresso-mascarpone-tiramisu",
      name: "Table-Side Classic Tiramisu",
      category: "Desserts",
      price: 13.50,
      rating: 4.9,
      reviews: 158,
      badge: "Popular",
      featured: false,
      available: true,
      prepTime: "6 mins",
      calories: "440 kcal",
      shortDesc: "Savoiardi biscuits soaked in single-origin espresso with whipped mascarpone and cocoa.",
      fullDesc: "Crisp ladyfingers steeped in cold-brewed Ethiopian espresso and dark rum, layered with cloud-like Marsala mascarpone zabaglione and dusted with Valrhona cocoa.",
      ingredients: ["Mascarpone", "Savoiardi", "Single-Origin Espresso", "Dark Cocoa", "Marsala"],
      portions: [{ label: "Individual", priceDelta: 0 }],
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80"
    },

    // DRINKS (2)
    {
      id: "smoked-rosemary-old-fashioned",
      name: "Smoked Rosemary & Fig Old Fashioned",
      category: "Drinks",
      price: 17.00,
      rating: 4.9,
      reviews: 144,
      badge: "Signature",
      featured: false,
      available: true,
      prepTime: "5 mins",
      calories: "190 kcal",
      shortDesc: "Small-batch bourbon, spiced fig reduction, walnut bitters, and torched rosemary sprig.",
      fullDesc: "Crafted with 10-year Kentucky straight bourbon stirred over a hand-carved crystal ice sphere with house-made black mission fig syrup, black walnut bitters, and aromatic torched rosemary smoke.",
      ingredients: ["Small-Batch Bourbon", "Fig Reduction", "Walnut Bitters", "Torched Rosemary"],
      portions: [{ label: "Single Pour", priceDelta: 0 }, { label: "Zero-Proof Botanical", priceDelta: -4 }],
      image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "blood-orange-botanical-spritz",
      name: "Blood Orange & Sage Botanical Spritz",
      category: "Drinks",
      price: 13.00,
      rating: 4.8,
      reviews: 96,
      badge: null,
      featured: false,
      available: true,
      prepTime: "4 mins",
      calories: "120 kcal",
      shortDesc: "Fresh Sicilian blood orange juice, garden sage infusion, sparkling mineral water, and thyme.",
      fullDesc: "A vibrant, refreshing house aperitif (available zero-proof or with Prosecco) blending cold-pressed blood orange, garden sage cordial, gentian root bitters, and crisp sparkling water.",
      ingredients: ["Blood Orange", "Garden Sage", "Gentian Bitters", "Sparkling Water"],
      portions: [{ label: "Zero-Proof", priceDelta: 0 }, { label: "With Prosecco", priceDelta: 4 }],
      image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80"
    }
  ],

  offers: [
    {
      title: "Chef's 3-Course Sunset Tasting",
      discount: "20% Off",
      description: "Enjoy a curated starter, wood-fired main course, and artisan dessert every Tuesday through Thursday from 5:00 PM to 6:30 PM.",
      ctaText: "Reserve Sunset Table",
      ctaLink: "reservation.html",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Weekend Wood-Fired Feast",
      discount: "Save $15",
      description: "Order any two artisan sourdough pizzas and a sharing burrata board online using promo code EMBER15 at checkout.",
      ctaText: "Order Online",
      ctaLink: "menu.html",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Wine & Steak Wednesday",
      discount: "Complimentary Pairing",
      description: "Every Wednesday evening, receive a complimentary sommelier-selected Cabernet glass with our 35-Day Dry-Aged Ribeye.",
      ctaText: "Book Wednesday",
      ctaLink: "reservation.html",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
    }
  ],

  testimonials: [
    {
      name: "Claire Bennett",
      role: "Culinary Critic, SoHo Living",
      rating: 5,
      quote: "Ember & Sage strikes that rare balance between cozy neighborhood warmth and Michelin-caliber precision. The 35-day ribeye and lobster tagliolini are unforgettable.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "Marcus Vance",
      role: "Regular Guest",
      rating: 5,
      quote: "We celebrated our anniversary in the private dining alcove. From the smoked rosemary cocktails to the burnt Basque cheesecake, every detail felt effortless.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "Elena Rostova",
      role: "Food Photographer",
      rating: 5,
      quote: "Their online ordering arrives just as crisp and vibrant as dining in-house. The truffle mushroom sourdough pizza is easily the best in downtown Manhattan.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "Daniel Kim",
      role: "Sommelier & Host",
      rating: 5,
      quote: "The wine list is thoughtfully curated without being pretentious, and the staff knows every farm and producer behind each seasonal plate.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "Sophia Alverez",
      role: "Interior Architect",
      rating: 5,
      quote: "The lighting, walnut tables, and open hearth make this the warmest dining room in SoHo. Our whole studio comes here every Friday.",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "Liam O'Connor",
      role: "Weekend Regular",
      rating: 5,
      quote: "The Wagyu Smash Burger and Smoked Rosemary Old Fashioned are unmatched. Even on a busy Saturday night, service feels calm and personal.",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "Hannah Lin",
      role: "Pastry Enthusiast",
      rating: 5,
      quote: "Save room for the San Sebastián Burnt Cheesecake! That caramelized crust with the molten vanilla center is worth the trip alone.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "Arthur Pendelton",
      role: "Private Event Host",
      rating: 5,
      quote: "Hosted a 20-person client dinner in the Glasshouse Alcove. Custom menus, seamless pacing, and every guest raved about the branzino.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80"
    }
  ],

  team: [
    {
      name: "Chef Julian Mercer",
      role: "Executive Chef & Co-Founder",
      bio: "Trained in Lyon and San Sebastián, Julian brings 16 years of open-hearth wood-fire mastery and farm-direct sourcing to Ember & Sage.",
      image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=700&q=80"
    },
    {
      name: "Chef Sofia Moretti",
      role: "Head of Pastry & Bakery",
      bio: "Sofia oversees our 72-hour sourdough fermentation program and crafts seasonal desserts rooted in classic European technique.",
      image: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=700&q=80"
    },
    {
      name: "Liam Hawthorne",
      role: "Beverage Director & Sommelier",
      bio: "Curating low-intervention wines and botanical cocktails, Liam pairs every dish with bright, herbaceous cellar selections.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=700&q=80"
    }
  ],

  gallery: [
    { id: 1, category: "Food", title: "35-Day Dry-Aged Ribeye", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80" },
    { id: 2, category: "Interior", title: "Candlelit Main Dining Room", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80" },
    { id: 3, category: "Food", title: "Wood-Fired Sourdough Pizza", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80" },
    { id: 4, category: "Chef & Kitchen", title: "Open Hearth Plating", image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80" },
    { id: 5, category: "Interior", title: "Craft Cocktail Bar", image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=80" },
    { id: 6, category: "Food", title: "Maine Lobster Tagliolini", image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80" },
    { id: 7, category: "Events", title: "Private Chef's Table", image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80" },
    { id: 8, category: "Exterior", title: "SoHo Evening Terrace", image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80" },
    { id: 9, category: "Chef & Kitchen", title: "Fresh Pasta Craft", image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80" },
    { id: 10, category: "Food", title: "San Sebastián Cheesecake", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80" },
    { id: 11, category: "Events", title: "Sommelier Wine Tasting", image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=80" },
    { id: 12, category: "Exterior", title: "Crosby Street Entrance", image: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80" }
  ],

  blogs: [
    {
      id: "art-of-white-oak-cooking",
      title: "The Art of Cooking Over White Oak Embers",
      category: "Behind the Kitchen",
      date: "November 18, 2026",
      readTime: "5 min read",
      author: "Chef Julian Mercer",
      authorRole: "Executive Chef",
      featured: true,
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80",
      excerpt: "Why we swapped gas burners for seasoned white oak and how live-fire temperature zones transform seasonal produce and prime cuts.",
      content: `
        <p>When we first sketched the kitchen for Ember & Sage, one conviction stood above everything else: fire should not be hidden behind stainless steel. It should be the heartbeat of the dining room.</p>
        <p>Cooking over seasoned white oak requires patience, intuition, and constant attention. Unlike gas dials, wood embers breathe. At the start of service, logs burn hot and bright—ideal for blistering 72-hour sourdough pizzas in 90 seconds. An hour later, those same logs collapse into glowing coals radiating steady infrared heat, perfect for searing our 35-day dry-aged ribeye.</p>
        <h3>Flavor Without Masking</h3>
        <p>The goal of live-fire cooking is never to overpower ingredients with heavy smoke. White oak burns clean and sweet, imparting a subtle toasted warmth that lifts natural flavors—whether it is heirloom figs, Mediterranean branzino, or humble winter cauliflower.</p>
        <p>Every evening at 4:30 PM, our hearth team lights the first logs. By the time the doors open, the room carries the unmistakable aroma of warm wood, rosemary, and browned butter.</p>
      `
    },
    {
      id: "72-hour-sourdough-secret",
      title: "Inside Our 72-Hour Sourdough Fermentation",
      category: "Chef's Recipes",
      date: "November 10, 2026",
      readTime: "4 min read",
      author: "Chef Sofia Moretti",
      authorRole: "Head of Pastry & Bakery",
      featured: false,
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
      excerpt: "Time, wild yeast, and heritage stone-milled flour: discover what gives our hearth bread and pizza crust its airy crunch.",
      content: `
        <p>Great bread cannot be hurried. Our house levain—fed daily since 2021—is blended with organic stone-ground Tipo 00 and heritage red fife flour, then cold-fermented for a full 72 hours.</p>
        <p>During those three days at 38°F, natural enzymes break down complex starches into simple sugars and gentle lactic acids. The result is a dough that blisters beautifully in our 850°F oven, yielding a crisp, shattering exterior and a light, digestible crumb.</p>
        <h3>Tips for Home Bakers</h3>
        <ul>
          <li>Use cold water during mixing to slow fermentation and build gluten strength naturally.</li>
          <li>Allow your dough balls to rest at room temperature for at least 3 hours before stretching.</li>
          <li>Preheat your baking steel for a full 45 minutes before launching your pizza.</li>
        </ul>
      `
    },
    {
      id: "autumn-harvest-foraging",
      title: "Autumn Harvest: Partnering with Hudson Valley Farms",
      category: "Fresh Ingredients",
      date: "October 29, 2026",
      readTime: "6 min read",
      author: "Chef Julian Mercer",
      authorRole: "Executive Chef",
      featured: false,
      image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80",
      excerpt: "Meet the small family orchards and organic growers supplying our kitchen with heirloom squash, wild chanterelles, and raw honey.",
      content: `
        <p>Every Tuesday morning, crates of soil-dusted carrots, crisp Honeycrisp apples, and golden chanterelles arrive at our Crosby Street kitchen straight from Hudson Valley farms.</p>
        <p>By writing our menu around micro-seasons rather than fixed yearly templates, we celebrate ingredients at their absolute peak. When frost sweetens the parsnips, they become the velvety bed beneath our cider-brined roast chicken.</p>
      `
    },
    {
      id: "botanical-cocktails-guide",
      title: "Botanical Mixology: Pairing Herbs with Aged Spirits",
      category: "Food & Flavor",
      date: "October 18, 2026",
      readTime: "4 min read",
      author: "Liam Hawthorne",
      authorRole: "Beverage Director",
      featured: false,
      image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=80",
      excerpt: "How culinary herbs like garden sage, torched rosemary, and wild thyme bring brightness to classic cocktails and zero-proof spritzes.",
      content: `
        <p>At our bar, the spice rack is just as important as the liquor shelf. We treat cocktails like composed dishes—balancing acid, bitterness, sweetness, and aroma.</p>
        <p>Our Smoked Rosemary & Fig Old Fashioned uses a quick torch pass over fresh rosemary to release essential oils into the glass, creating an aromatic bridge between the bourbon and our wood-fired menu.</p>
      `
    },
    {
      id: "perfect-date-night-pairing",
      title: "Curating the Ideal 3-Course Dinner & Wine Pairing",
      category: "Food & Flavor",
      date: "October 05, 2026",
      readTime: "5 min read",
      author: "Liam Hawthorne",
      authorRole: "Beverage Director",
      featured: false,
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=80",
      excerpt: "From crisp Franciacorta alongside creamy burrata to structured Barolo with dry-aged beef, here is our sommelier's effortless guide.",
      content: `
        <p>Great wine pairing doesn't require memorizing vintages. It comes down to matching weight and texture. Start light and bright with our Wood-Roasted Burrata paired with a mineral-driven Vermentino, transition to a medium-bodied Pinot Noir or rich Cabernet for the main course, and finish with an espresso-laced digestif.</p>
      `
    },
    {
      id: "hosting-private-celebrations",
      title: "Designing Memorable Private Dinners at Ember & Sage",
      category: "Restaurant Events",
      date: "September 22, 2026",
      readTime: "4 min read",
      author: "Claire Vance",
      authorRole: "Events & Hospitality Lead",
      featured: false,
      image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80",
      excerpt: "Whether planning an intimate 12-guest milestone dinner or a 40-person creative launch, discover our bespoke dining alcoves.",
      content: `
        <p>Sharing a long table with the people you love is at the core of hospitality. Our Glasshouse Alcove seats up to 24 guests under warm brass pendants, with custom-printed seasonal menus and dedicated sommelier service.</p>
      `
    }
  ],

  seatingZones: [
    {
      id: "Main Dining Room",
      title: "Main Dining Room",
      capacity: "1 – 8 Guests",
      ambiance: "Candlelit walnut tables & velvet banquettes",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "Open-Hearth Chef's Counter",
      title: "Chef's Hearth Counter",
      capacity: "1 – 4 Guests",
      ambiance: "Front-row view of the white oak open fire",
      image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "Heated Crosby Street Patio",
      title: "Heated SoHo Patio",
      capacity: "2 – 6 Guests",
      ambiance: "Open-air street-side dining under warm lanterns",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "Glasshouse Private Alcove",
      title: "Glasshouse Alcove",
      capacity: "8 – 24 Guests",
      ambiance: "Semi-private brass-framed celebration space",
      image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=600&q=80"
    }
  ],

  faqs: [
    {
      q: "What are your opening hours?",
      a: "We are open Monday through Thursday from 11:30 AM to 10:00 PM, Friday and Saturday from 11:30 AM to 11:30 PM, and Sunday from 11:00 AM to 9:30 PM."
    },
    {
      q: "Do you offer home delivery and takeaway?",
      a: "Yes! You can order directly through our Online Order page for both fast doorstep delivery within 5 miles or scheduled curbside takeaway."
    },
    {
      q: "Can I reserve a table online?",
      a: "Yes, our Reservation page allows you to request a table for indoor dining, patio seating, or our private dining alcove. For parties larger than 10, please call us directly."
    },
    {
      q: "Do you have vegetarian and gluten-friendly options?",
      a: "Absolutely. Dishes like our Wood-Roasted Burrata, Harissa Cauliflower Steak, Crispy Roman Artichokes, and Margherita Pizza are vegetarian. We also offer gluten-friendly preparations upon request."
    },
    {
      q: "What payment methods are accepted?",
      a: "In-restaurant we accept all major credit/debit cards, Apple Pay, Google Pay, and cash. Online demo orders support Cash on Delivery and Pay at Restaurant."
    },
    {
      q: "Do you host private events or celebrations?",
      a: "Yes, our Glasshouse Alcove accommodates up to 24 seated guests and 40 for cocktail receptions with customizable tasting menus."
    }
  ]
};

(function enrichMenuMetadata() {
  const metaMap = {
    "charred-burrata-heirloom": { dietary: ["Vegetarian"], pairingId: "blood-orange-botanical-spritz", pairingNote: "Bright blood orange & sage acidity cuts cleanly through creamy Pugliese burrata." },
    "crispy-artichoke-aioli": { dietary: ["Vegetarian"], pairingId: "blood-orange-botanical-spritz", pairingNote: "Citrusy botanicals elevate crispy semolina-dusted baby artichokes." },
    "steak-tartare-brioche": { dietary: [], pairingId: "smoked-rosemary-old-fashioned", pairingNote: "Smoked rosemary bourbon mirrors the rich, savory depth of prime tenderloin." },
    "oak-grilled-ribeye": { dietary: ["Gluten-Free"], pairingId: "smoked-rosemary-old-fashioned", pairingNote: "Charred white oak crust meets warm Kentucky bourbon and black walnut bitters." },
    "herb-roasted-chicken": { dietary: ["Gluten-Free"], pairingId: "blood-orange-botanical-spritz", pairingNote: "Herbal garden sage in the spritz echoes the 24-hour cider & sage brine." },
    "braised-short-rib": { dietary: ["Gluten-Free"], pairingId: "smoked-rosemary-old-fashioned", pairingNote: "Spiced fig reduction complements espresso-braised short rib effortlessly." },
    "roasted-cauliflower-steak": { dietary: ["Vegan", "Gluten-Free", "Spicy"], pairingId: "blood-orange-botanical-spritz", pairingNote: "Chilled blood orange cools smoky rose harissa spice." },
    "truffle-wild-mushroom-pizza": { dietary: ["Vegetarian"], pairingId: "smoked-rosemary-old-fashioned", pairingNote: "Earthy chanterelles and black truffle shine alongside aromatic rosemary smoke." },
    "hot-honey-soppressata-pizza": { dietary: ["Spicy"], pairingId: "blood-orange-botanical-spritz", pairingNote: "Effervescent spritz refreshes the palate after Calabrian chili honey heat." },
    "margherita-bufala-pizza": { dietary: ["Vegetarian"], pairingId: "blood-orange-botanical-spritz", pairingNote: "Crisp botanical notes balance sweet San Marzano tomatoes and buffalo mozzarella." },
    "wagyu-ember-burger": { dietary: [], pairingId: "smoked-rosemary-old-fashioned", pairingNote: "Rich Wagyu and aged Gruyère pair classically with a bold Old Fashioned." },
    "crispy-buttermilk-chicken-burger": { dietary: [], pairingId: "blood-orange-botanical-spritz", pairingNote: "Sparkling citrus lifts the crispy spiced buttermilk crust." },
    "smoked-portobello-burger": { dietary: ["Vegetarian"], pairingId: "blood-orange-botanical-spritz", pairingNote: "Herbal notes pair naturally with balsamic-glazed portobello and halloumi." },
    "lobster-saffron-tagliolini": { dietary: [], pairingId: "blood-orange-botanical-spritz", pairingNote: "Delicate gentian bitters and blood orange highlight sweet Maine lobster." },
    "cacio-e-pepe-tonnarelli": { dietary: ["Vegetarian"], pairingId: "smoked-rosemary-old-fashioned", pairingNote: "Cracked Tellicherry pepper resonates with warm spiced bourbon notes." },
    "wild-boar-ragu-pappardelle": { dietary: [], pairingId: "smoked-rosemary-old-fashioned", pairingNote: "Slow-simmered Chianti ragù loves oak-aged spirits." },
    "pan-seared-king-salmon": { dietary: ["Gluten-Free"], pairingId: "blood-orange-botanical-spritz", pairingNote: "Bright citrus cuts through crisp-skinned King salmon and champagne beurre blanc." },
    "grilled-mediterranean-branzino": { dietary: ["Gluten-Free"], pairingId: "blood-orange-botanical-spritz", pairingNote: "Mediterranean botanicals mirror charred lemon and crispy capers." },
    "seared-sea-scallops": { dietary: ["Gluten-Free"], pairingId: "blood-orange-botanical-spritz", pairingNote: "Sweet corn risotto and caramelized scallops pair with vibrant blood orange." },
    "burnt-basque-cheesecake": { dietary: ["Vegetarian", "Gluten-Free"], pairingId: "smoked-rosemary-old-fashioned", pairingNote: "Bittersweet caramelized cheesecake crust pairs decadently with fig bourbon." },
    "dark-chocolate-torte": { dietary: ["Vegetarian", "Gluten-Free"], pairingId: "smoked-rosemary-old-fashioned", pairingNote: "70% Valrhona dark chocolate and walnut bitters are a timeless match." },
    "espresso-mascarpone-tiramisu": { dietary: ["Vegetarian"], pairingId: "smoked-rosemary-old-fashioned", pairingNote: "Bourbon and fig notes round out single-origin espresso zabaglione." },
    "smoked-rosemary-old-fashioned": { dietary: ["Vegan", "Gluten-Free"], pairingId: "burnt-basque-cheesecake", pairingNote: "Pair this cocktail with our San Sebastián Burnt Cheesecake for a classic finish." },
    "blood-orange-botanical-spritz": { dietary: ["Vegan", "Gluten-Free"], pairingId: "charred-burrata-heirloom", pairingNote: "Enjoy as an aperitif alongside Wood-Roasted Burrata & Heirloom Fig." }
  };

  window.RESTAURANT_DATA.menuItems.forEach((item) => {
    const meta = metaMap[item.id] || { dietary: [] };
    item.dietary = meta.dietary;
    item.pairingId = meta.pairingId || null;
    item.pairingNote = meta.pairingNote || "";
  });
})();
