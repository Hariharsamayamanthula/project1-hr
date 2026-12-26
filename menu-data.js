/* ==========================================================================
   RK GROUP OF HOTELS — Sample Preview Menu Dataset
   RK Paradise (Opp. Bus Stand) & RK Family Restaurant (Kennedy Road)
   Machilipatnam, Andhra Pradesh
   Note: Verified public items marked with ★; remaining prices are realistic
   illustrative placeholders ready to swap with the official printed menu.
   ========================================================================== */

window.RK_MENU_SECTIONS = [
  {
    id: 'biryanis',
    group: 'biryanis',
    title: 'Signature Biryanis',
    subtitle: 'Slow-Cooked Dum & Coastal Specialties · Both Venues',
    image: 'assets/dish-seafood.jpg',
    items: [
      { name: 'Chicken Dum Biryani', price: '₹285', diet: 'non-veg', special: true },
      { name: 'Chicken Fry Piece Biryani', price: '₹315', diet: 'non-veg', special: true },
      { name: 'Chicken Mughlai Biryani', price: '₹550', diet: 'non-veg', special: true },
      { name: 'RK Special Boneless Chicken Biryani', price: '₹339', diet: 'non-veg', special: true },
      { name: 'Mutton Dum Biryani', price: '₹389', diet: 'non-veg', special: true },
      { name: 'Mutton Fry Piece Biryani', price: '₹419', diet: 'non-veg' },
      { name: 'Prawns Dum Biryani', price: '₹379', diet: 'non-veg', special: true },
      { name: 'Apollo Fish Biryani', price: '₹369', diet: 'non-veg' },
      { name: 'Egg Dum Biryani', price: '₹219', diet: 'non-veg' },
      { name: 'Veg Dum Biryani', price: '₹229', diet: 'veg' },
      { name: 'Paneer Biryani', price: '₹269', diet: 'veg', special: true },
      { name: 'Mushroom Biryani', price: '₹259', diet: 'veg' },
      { name: 'Kaju Biryani', price: '₹289', diet: 'veg' },
      { name: 'Natu Kodi Biryani (Weekend Special)', price: '₹379', diet: 'non-veg' }
    ]
  },
  {
    id: 'family-packs',
    group: 'biryanis',
    title: 'Family Packs & Pulaos',
    subtitle: 'Supreme Sharing Packs & Teluguinti Pulaos',
    image: 'assets/dish-mutton.jpg',
    items: [
      { name: 'Chicken Biryani Family Pack (Serves 4)', price: '₹699', diet: 'non-veg', special: true },
      { name: 'Supreme Mega Chicken Pack (Serves 6–7)', price: '₹1,099', diet: 'non-veg', special: true },
      { name: 'Mutton Biryani Family Pack', price: '₹949', diet: 'non-veg' },
      { name: 'Veg Biryani Family Pack', price: '₹549', diet: 'veg' },
      { name: 'Konaseema Kodi Pulao', price: '₹329', diet: 'non-veg', special: true },
      { name: 'Teluguinti Royyala Pulao', price: '₹389', diet: 'non-veg', special: true },
      { name: 'RK Special Fry Piece Pulao', price: '₹339', diet: 'non-veg' },
      { name: 'Natu Kodi Pulao', price: '₹369', diet: 'non-veg' },
      { name: 'Gutti Vankaya Pulao', price: '₹249', diet: 'veg', special: true },
      { name: 'Ulavacharu Chicken Pulao', price: '₹349', diet: 'non-veg' },
      { name: 'Paneer Pulao', price: '₹269', diet: 'veg' },
      { name: 'Jeera Rice / Ghee Rice', price: '₹199', diet: 'veg' }
    ]
  },
  {
    id: 'veg-starters',
    group: 'starters',
    title: 'Veg & Tandoori Starters',
    subtitle: 'Crispy Indo-Chinese & Smoky Clay-Oven Bites',
    image: 'assets/dish-seafood.jpg',
    items: [
      { name: 'Veg Manchurian (Dry / Wet)', price: '₹210', diet: 'veg', special: true },
      { name: 'Paneer Majestic', price: '₹279', diet: 'veg', special: true },
      { name: 'Chilli Paneer', price: '₹269', diet: 'veg' },
      { name: 'Paneer 65', price: '₹269', diet: 'veg' },
      { name: 'Crispy Baby Corn', price: '₹239', diet: 'veg' },
      { name: 'Gobi Manchurian', price: '₹209', diet: 'veg' },
      { name: 'Mushroom Pepper Fry', price: '₹259', diet: 'veg' },
      { name: 'Paneer Tikka (Tandoor)', price: '₹289', diet: 'veg', special: true },
      { name: 'Hara Bhara Kebab', price: '₹239', diet: 'veg' },
      { name: 'Crispy Corn Salt & Pepper', price: '₹229', diet: 'veg' },
      { name: 'Spring Rolls (Veg)', price: '₹219', diet: 'veg' },
      { name: 'Kaju Fry (Spiced)', price: '₹299', diet: 'veg' }
    ]
  },
  {
    id: 'non-veg-starters',
    group: 'starters',
    title: 'Non-Veg & Coastal Starters',
    subtitle: 'Andhra Fry Specialties, Seafood & Tandoori',
    image: 'assets/dish-mutton.jpg',
    items: [
      { name: 'Chicken 65', price: '₹289', diet: 'non-veg', special: true },
      { name: 'Chilli Chicken (Dry / Gravy)', price: '₹279', diet: 'non-veg' },
      { name: 'Chicken Lollipop (6 Pcs)', price: '₹299', diet: 'non-veg', special: true },
      { name: 'Chicken Majestic', price: '₹299', diet: 'non-veg' },
      { name: 'Pepper Chicken Roast', price: '₹299', diet: 'non-veg' },
      { name: 'Apollo Fish', price: '₹329', diet: 'non-veg', special: true },
      { name: 'Royyala Vepudu (Andhra Prawns Fry)', price: '₹349', diet: 'non-veg', special: true },
      { name: 'Loose Prawns', price: '₹359', diet: 'non-veg' },
      { name: 'Tandoori Chicken (Half / Full)', price: '₹319 / ₹579', diet: 'non-veg', special: true },
      { name: 'Chicken Tikka Kebab', price: '₹309', diet: 'non-veg' },
      { name: 'Mutton Pepper Fry', price: '₹379', diet: 'non-veg' },
      { name: 'Chilli Egg / Egg 65', price: '₹199', diet: 'non-veg' }
    ]
  },
  {
    id: 'teluguinti-curries',
    group: 'curries',
    title: 'Teluguinti Kuralu & Vepudulu',
    subtitle: 'Authentic Andhra Regional Curries & Fries',
    image: 'assets/dish-mutton.jpg',
    items: [
      { name: 'Andhra Kodi Kura (Chicken Curry)', price: '₹289', diet: 'non-veg', special: true },
      { name: 'Gongura Chicken Curry', price: '₹309', diet: 'non-veg', special: true },
      { name: 'Natu Kodi Iguru', price: '₹349', diet: 'non-veg' },
      { name: 'Gongura Mutton', price: '₹399', diet: 'non-veg', special: true },
      { name: 'Andhra Mutton Curry', price: '₹379', diet: 'non-veg' },
      { name: 'Royyala Iguru (Coastal Prawn Curry)', price: '₹369', diet: 'non-veg', special: true },
      { name: 'Nellore Chepala Pulusu', price: '₹329', diet: 'non-veg' },
      { name: 'Kodi Vepudu (Boneless Fry)', price: '₹299', diet: 'non-veg' },
      { name: 'Gutti Vankaya Curry', price: '₹229', diet: 'veg', special: true },
      { name: 'Bendakaya Fry', price: '₹189', diet: 'veg' },
      { name: 'Pappu Tomato / Gongura Dal', price: '₹169', diet: 'veg' },
      { name: 'Ulava Charu (with Cream)', price: '₹179', diet: 'veg' }
    ]
  },
  {
    id: 'north-indian',
    group: 'curries',
    title: 'North Indian Curries',
    subtitle: 'Rich Gravies Crafted for Naans & Kulchas',
    image: 'assets/dish-seafood.jpg',
    items: [
      { name: 'Mushroom Curry', price: '₹275', diet: 'veg', special: true },
      { name: 'Paneer Butter Masala', price: '₹279', diet: 'veg', special: true },
      { name: 'Kadai Paneer', price: '₹279', diet: 'veg' },
      { name: 'Kaju Paneer Masala', price: '₹299', diet: 'veg', special: true },
      { name: 'Mixed Veg Curry', price: '₹229', diet: 'veg' },
      { name: 'Dal Tadka / Dal Fry', price: '₹189', diet: 'veg' },
      { name: 'Butter Chicken Masala', price: '₹319', diet: 'non-veg', special: true },
      { name: 'Chicken Tikka Masala', price: '₹319', diet: 'non-veg' },
      { name: 'Kadai Chicken', price: '₹299', diet: 'non-veg' },
      { name: 'Mutton Rogan Josh', price: '₹399', diet: 'non-veg' },
      { name: 'Kadai Mutton', price: '₹389', diet: 'non-veg' },
      { name: 'Egg Masala Curry', price: '₹209', diet: 'non-veg' }
    ]
  },
  {
    id: 'breads-soups',
    group: 'breads',
    title: 'Tandoori Breads & Soups',
    subtitle: 'Fresh Clay-Oven Rotis & Hot Comfort Broths',
    image: 'assets/kitchen-craft.jpg',
    items: [
      { name: 'Tandoori Roti / Butter Roti', price: '₹35 / ₹45', diet: 'veg' },
      { name: 'Plain Naan / Butter Naan', price: '₹45 / ₹55', diet: 'veg', special: true },
      { name: 'Garlic Butter Naan', price: '₹69', diet: 'veg', special: true },
      { name: 'Masala Kulcha / Paneer Kulcha', price: '₹79 / ₹95', diet: 'veg' },
      { name: 'Laccha Paratha', price: '₹60', diet: 'veg' },
      { name: 'Veg Manchow Soup', price: '₹129', diet: 'veg' },
      { name: 'Veg Hot & Sour Soup', price: '₹129', diet: 'veg' },
      { name: 'Sweet Corn Soup (Veg / Chicken)', price: '₹129 / ₹159', diet: 'mixed' },
      { name: 'Chicken Manchow Soup', price: '₹159', diet: 'non-veg', special: true },
      { name: 'Lemon Coriander Soup (Veg / Chicken)', price: '₹139 / ₹169', diet: 'mixed' },
      { name: 'Green Salad / Onion Salad', price: '₹89 / ₹49', diet: 'veg' },
      { name: 'Mix Raita / Curd', price: '₹69 / ₹59', diet: 'veg' }
    ]
  },
  {
    id: 'chinese-rice',
    group: 'chinese',
    title: 'Fried Rice & Noodles',
    subtitle: 'Wok-Tossed Favorites Across Veg & Non-Veg',
    image: 'assets/dish-seafood.jpg',
    items: [
      { name: 'Veg Fried Rice', price: '₹220', diet: 'veg', special: true },
      { name: 'Schezwan Veg Fried Rice', price: '₹239', diet: 'veg' },
      { name: 'Kaju / Paneer Fried Rice', price: '₹269', diet: 'veg' },
      { name: 'Egg Fried Rice', price: '₹229', diet: 'non-veg' },
      { name: 'Chicken Fried Rice', price: '₹269', diet: 'non-veg', special: true },
      { name: 'RK Special Mixed Fried Rice', price: '₹309', diet: 'non-veg', special: true },
      { name: 'Prawns Fried Rice', price: '₹319', diet: 'non-veg' },
      { name: 'Veg Soft / Hakka Noodles', price: '₹210', diet: 'veg' },
      { name: 'Schezwan Veg Noodles', price: '₹229', diet: 'veg' },
      { name: 'Egg Noodles', price: '₹229', diet: 'non-veg' },
      { name: 'Chicken Soft Noodles', price: '₹259', diet: 'non-veg', special: true },
      { name: 'Chicken Schezwan Noodles', price: '₹279', diet: 'non-veg' }
    ]
  },
  {
    id: 'beverages-desserts',
    group: 'desserts',
    title: 'Beverages & Desserts',
    subtitle: 'Chilled Coolers, Shakes & Royal Indian Sweets',
    image: 'assets/dish-dessert.jpg',
    items: [
      { name: 'Fresh Lime Soda (Salt / Sweet / Mix)', price: '₹99', diet: 'veg' },
      { name: 'Sweet / Salt Lassi', price: '₹119', diet: 'veg' },
      { name: 'Masala Buttermilk', price: '₹89', diet: 'veg' },
      { name: 'Virgin Mint Mojito', price: '₹139', diet: 'veg', special: true },
      { name: 'Blue Lagoon Cooler', price: '₹149', diet: 'veg' },
      { name: 'Mango / Chocolate Milkshake', price: '₹169', diet: 'veg' },
      { name: 'Soft Drinks / Mineral Water', price: '₹40 / MRP', diet: 'veg' },
      { name: 'Double Ka Meetha', price: '₹139', diet: 'veg', special: true },
      { name: 'Apricot Delight', price: '₹169', diet: 'veg', special: true },
      { name: 'Gulab Jamun (with Vanilla Scoop)', price: '₹149', diet: 'veg' },
      { name: 'Qubani Ka Meetha', price: '₹159', diet: 'veg' },
      { name: 'Vanilla / Butterscotch / Chocolate Scoop', price: '₹119', diet: 'veg' }
    ]
  }
];
