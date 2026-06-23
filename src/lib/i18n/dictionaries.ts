import type { Locale } from "@/lib/types";

// Every user-facing string in the storefront + admin lives here in 3 languages.
// Product names/descriptions are entered once by the admin (single language).

export interface Dictionary {
  nav: {
    home: string;
    shop: string;
    cart: string;
    search: string;
    menu: string;
    admin: string;
  };
  common: {
    brand: string;
    tagline: string;
    currency: string; // suffix shown after prices, e.g. "DA"
    addToCart: string;
    soldOut: string;
    outOfStock: string;
    inStock: string;
    viewAll: string;
    new: string;
    sale: string;
    from: string;
    quantity: string;
    size: string;
    color: string;
    oneSize: string;
    loading: string;
    backToShop: string;
    free: string;
  };
  home: {
    heroKicker: string;
    heroTitleA: string;
    heroTitleB: string;
    heroSub: string;
    shopNow: string;
    featured: string;
    featuredSub: string;
    categories: string;
    newDrops: string;
    newDropsSub: string;
    marquee: string[];
    perk1Title: string;
    perk1Sub: string;
    perk2Title: string;
    perk2Sub: string;
    perk3Title: string;
    perk3Sub: string;
  };
  shop: {
    title: string;
    resultsCount: (n: number) => string;
    all: string;
    sortBy: string;
    sortNew: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    searchPlaceholder: string;
    empty: string;
    emptyHint: string;
  };
  product: {
    description: string;
    details: string;
    related: string;
    chooseSize: string;
    chooseColor: string;
    addedToCart: string;
    notFound: string;
  };
  cart: {
    title: string;
    empty: string;
    emptyHint: string;
    subtotal: string;
    shipping: string;
    shippingAtCheckout: string;
    total: string;
    checkout: string;
    remove: string;
    continue: string;
    items: (n: number) => string;
  };
  checkout: {
    title: string;
    contact: string;
    fullName: string;
    phone: string;
    wilaya: string;
    selectWilaya: string;
    address: string;
    notes: string;
    notesPlaceholder: string;
    deliveryMethod: string;
    homeDelivery: string;
    summary: string;
    placeOrder: string;
    placing: string;
    cod: string;
    codNote: string;
    required: string;
    invalidPhone: string;
    emptyCart: string;
    errorGeneric: string;
  };
  order: {
    confirmedTitle: string;
    confirmedSub: string;
    orderNumber: string;
    weWillCall: string;
    summary: string;
    customer: string;
    keepShopping: string;
    statusLabel: string;
    notFound: string;
  };
  status: Record<string, string>;
  footer: {
    about: string;
    links: string;
    contact: string;
    rights: string;
    builtFree: string;
    followUs: string;
  };
  admin: {
    title: string;
    login: string;
    password: string;
    signIn: string;
    signingIn: string;
    wrongPassword: string;
    logout: string;
    dashboard: string;
    products: string;
    orders: string;
    backToStore: string;
    // dashboard
    totalProducts: string;
    totalOrders: string;
    pendingOrders: string;
    revenue: string;
    recentOrders: string;
    // products
    addProduct: string;
    editProduct: string;
    newProduct: string;
    name: string;
    slug: string;
    slugHint: string;
    description: string;
    price: string;
    oldPrice: string;
    category: string;
    images: string;
    imagesHint: string;
    addImage: string;
    imageUrl: string;
    colors: string;
    colorsHint: string;
    sizes: string;
    sizesHint: string;
    stock: string;
    featured: string;
    save: string;
    saving: string;
    cancel: string;
    delete: string;
    confirmDelete: string;
    noProducts: string;
    edit: string;
    preview: string;
    // orders
    orderCol: string;
    customerCol: string;
    phoneCol: string;
    wilayaCol: string;
    totalCol: string;
    statusCol: string;
    dateCol: string;
    actionsCol: string;
    noOrders: string;
    viewDetails: string;
    updateStatus: string;
    items: string;
    saved: string;
  };
}

const en: Dictionary = {
  nav: { home: "Home", shop: "Shop", cart: "Cart", search: "Search", menu: "Menu", admin: "Admin" },
  common: {
    brand: "TOPCAP",
    tagline: "Cap the culture",
    currency: "DA",
    addToCart: "Add to cart",
    soldOut: "Sold out",
    outOfStock: "Out of stock",
    inStock: "In stock",
    viewAll: "View all",
    new: "New",
    sale: "Sale",
    from: "From",
    quantity: "Quantity",
    size: "Size",
    color: "Color",
    oneSize: "One size",
    loading: "Loading…",
    backToShop: "Back to shop",
    free: "Free",
  },
  home: {
    heroKicker: "New season drop",
    heroTitleA: "CAPS THAT",
    heroTitleB: "HIT DIFFERENT",
    heroSub: "Premium snapbacks, truckers & dad hats. Curated for the streets of Algeria. Cash on delivery, 58 wilayas.",
    shopNow: "Shop now",
    featured: "Featured",
    featuredSub: "Hand-picked heat",
    categories: "Shop by style",
    newDrops: "New drops",
    newDropsSub: "Fresh on the shelf",
    marquee: ["FREE STYLE", "CASH ON DELIVERY", "58 WILAYAS", "NEW DROPS WEEKLY", "PREMIUM CAPS"],
    perk1Title: "Cash on delivery",
    perk1Sub: "Pay when it arrives",
    perk2Title: "58 wilayas",
    perk2Sub: "Delivered nationwide",
    perk3Title: "Premium quality",
    perk3Sub: "Built to last",
  },
  shop: {
    title: "All caps",
    resultsCount: (n) => `${n} ${n === 1 ? "product" : "products"}`,
    all: "All",
    sortBy: "Sort by",
    sortNew: "Newest",
    sortPriceAsc: "Price: low to high",
    sortPriceDesc: "Price: high to low",
    searchPlaceholder: "Search caps…",
    empty: "No caps found",
    emptyHint: "Try a different search or category.",
  },
  product: {
    description: "Description",
    details: "Details",
    related: "You might also like",
    chooseSize: "Choose a size",
    chooseColor: "Choose a color",
    addedToCart: "Added to cart",
    notFound: "Product not found",
  },
  cart: {
    title: "Your cart",
    empty: "Your cart is empty",
    emptyHint: "Looks like you haven't added any caps yet.",
    subtotal: "Subtotal",
    shipping: "Shipping",
    shippingAtCheckout: "Calculated at checkout",
    total: "Total",
    checkout: "Checkout",
    remove: "Remove",
    continue: "Continue shopping",
    items: (n) => `${n} ${n === 1 ? "item" : "items"}`,
  },
  checkout: {
    title: "Checkout",
    contact: "Delivery details",
    fullName: "Full name",
    phone: "Phone number",
    wilaya: "Wilaya",
    selectWilaya: "Select your wilaya",
    address: "Address",
    notes: "Order notes (optional)",
    notesPlaceholder: "Anything we should know?",
    deliveryMethod: "Delivery",
    homeDelivery: "Home delivery",
    summary: "Order summary",
    placeOrder: "Place order",
    placing: "Placing order…",
    cod: "Cash on delivery",
    codNote: "Pay in cash when your order is delivered. We'll call to confirm.",
    required: "This field is required",
    invalidPhone: "Enter a valid phone number",
    emptyCart: "Your cart is empty",
    errorGeneric: "Something went wrong. Please try again.",
  },
  order: {
    confirmedTitle: "Order confirmed!",
    confirmedSub: "Thank you for your order.",
    orderNumber: "Order number",
    weWillCall: "We'll call you shortly to confirm your delivery.",
    summary: "Order summary",
    customer: "Delivery to",
    keepShopping: "Keep shopping",
    statusLabel: "Status",
    notFound: "Order not found",
  },
  status: {
    pending: "Pending",
    confirmed: "Confirmed",
    shipped: "Shipped",
    delivered: "Delivered",
    cancelled: "Cancelled",
  },
  footer: {
    about: "Premium caps for the culture. Cash on delivery across all 58 wilayas of Algeria.",
    links: "Shop",
    contact: "Contact",
    rights: "All rights reserved.",
    builtFree: "Made with Next.js + MongoDB",
    followUs: "Follow us",
  },
  admin: {
    title: "Admin",
    login: "Admin login",
    password: "Password",
    signIn: "Sign in",
    signingIn: "Signing in…",
    wrongPassword: "Wrong password",
    logout: "Log out",
    dashboard: "Dashboard",
    products: "Products",
    orders: "Orders",
    backToStore: "Back to store",
    totalProducts: "Products",
    totalOrders: "Orders",
    pendingOrders: "Pending",
    revenue: "Revenue (delivered)",
    recentOrders: "Recent orders",
    addProduct: "Add product",
    editProduct: "Edit product",
    newProduct: "New product",
    name: "Name",
    slug: "Slug (URL)",
    slugHint: "Leave empty to auto-generate from name",
    description: "Description",
    price: "Price (DA)",
    oldPrice: "Old price (optional)",
    category: "Category",
    images: "Image URLs",
    imagesHint: "Paste direct image links (https://…). First image is the cover.",
    addImage: "Add image",
    imageUrl: "https://example.com/cap.jpg",
    colors: "Colors",
    colorsHint: "Comma separated, e.g. Black, White, Red",
    sizes: "Sizes",
    sizesHint: "Comma separated, e.g. S, M, L or leave for One size",
    stock: "Stock",
    featured: "Feature on homepage",
    save: "Save",
    saving: "Saving…",
    cancel: "Cancel",
    delete: "Delete",
    confirmDelete: "Delete this product?",
    noProducts: "No products yet. Add your first cap!",
    edit: "Edit",
    preview: "Preview",
    orderCol: "Order",
    customerCol: "Customer",
    phoneCol: "Phone",
    wilayaCol: "Wilaya",
    totalCol: "Total",
    statusCol: "Status",
    dateCol: "Date",
    actionsCol: "Actions",
    noOrders: "No orders yet.",
    viewDetails: "Details",
    updateStatus: "Update status",
    items: "Items",
    saved: "Saved",
  },
};

const fr: Dictionary = {
  nav: { home: "Accueil", shop: "Boutique", cart: "Panier", search: "Rechercher", menu: "Menu", admin: "Admin" },
  common: {
    brand: "TOPCAP",
    tagline: "La culture sur la tête",
    currency: "DA",
    addToCart: "Ajouter au panier",
    soldOut: "Épuisé",
    outOfStock: "Rupture de stock",
    inStock: "En stock",
    viewAll: "Voir tout",
    new: "Nouveau",
    sale: "Promo",
    from: "À partir de",
    quantity: "Quantité",
    size: "Taille",
    color: "Couleur",
    oneSize: "Taille unique",
    loading: "Chargement…",
    backToShop: "Retour à la boutique",
    free: "Gratuit",
  },
  home: {
    heroKicker: "Nouvelle collection",
    heroTitleA: "DES CASQUETTES",
    heroTitleB: "QUI EN IMPOSENT",
    heroSub: "Snapbacks, truckers & dad hats premium. Sélectionnés pour les rues d'Algérie. Paiement à la livraison, 58 wilayas.",
    shopNow: "Acheter",
    featured: "En vedette",
    featuredSub: "Notre sélection",
    categories: "Par style",
    newDrops: "Nouveautés",
    newDropsSub: "Fraîchement arrivées",
    marquee: ["STYLE LIBRE", "PAIEMENT À LA LIVRAISON", "58 WILAYAS", "NOUVEAUTÉS CHAQUE SEMAINE", "CASQUETTES PREMIUM"],
    perk1Title: "Paiement à la livraison",
    perk1Sub: "Payez à la réception",
    perk2Title: "58 wilayas",
    perk2Sub: "Livraison nationale",
    perk3Title: "Qualité premium",
    perk3Sub: "Conçues pour durer",
  },
  shop: {
    title: "Toutes les casquettes",
    resultsCount: (n) => `${n} ${n === 1 ? "produit" : "produits"}`,
    all: "Tout",
    sortBy: "Trier par",
    sortNew: "Plus récent",
    sortPriceAsc: "Prix croissant",
    sortPriceDesc: "Prix décroissant",
    searchPlaceholder: "Rechercher…",
    empty: "Aucune casquette trouvée",
    emptyHint: "Essayez une autre recherche ou catégorie.",
  },
  product: {
    description: "Description",
    details: "Détails",
    related: "Vous aimerez aussi",
    chooseSize: "Choisissez une taille",
    chooseColor: "Choisissez une couleur",
    addedToCart: "Ajouté au panier",
    notFound: "Produit introuvable",
  },
  cart: {
    title: "Votre panier",
    empty: "Votre panier est vide",
    emptyHint: "Vous n'avez pas encore ajouté de casquette.",
    subtotal: "Sous-total",
    shipping: "Livraison",
    shippingAtCheckout: "Calculée au paiement",
    total: "Total",
    checkout: "Commander",
    remove: "Retirer",
    continue: "Continuer mes achats",
    items: (n) => `${n} ${n === 1 ? "article" : "articles"}`,
  },
  checkout: {
    title: "Commande",
    contact: "Coordonnées de livraison",
    fullName: "Nom complet",
    phone: "Téléphone",
    wilaya: "Wilaya",
    selectWilaya: "Choisissez votre wilaya",
    address: "Adresse",
    notes: "Remarques (optionnel)",
    notesPlaceholder: "Une information à nous communiquer ?",
    deliveryMethod: "Livraison",
    homeDelivery: "Livraison à domicile",
    summary: "Récapitulatif",
    placeOrder: "Confirmer la commande",
    placing: "Envoi en cours…",
    cod: "Paiement à la livraison",
    codNote: "Payez en espèces à la réception. Nous vous appellerons pour confirmer.",
    required: "Ce champ est requis",
    invalidPhone: "Entrez un numéro valide",
    emptyCart: "Votre panier est vide",
    errorGeneric: "Une erreur est survenue. Réessayez.",
  },
  order: {
    confirmedTitle: "Commande confirmée !",
    confirmedSub: "Merci pour votre commande.",
    orderNumber: "Numéro de commande",
    weWillCall: "Nous vous appellerons bientôt pour confirmer la livraison.",
    summary: "Récapitulatif",
    customer: "Livraison à",
    keepShopping: "Continuer mes achats",
    statusLabel: "Statut",
    notFound: "Commande introuvable",
  },
  status: {
    pending: "En attente",
    confirmed: "Confirmée",
    shipped: "Expédiée",
    delivered: "Livrée",
    cancelled: "Annulée",
  },
  footer: {
    about: "Casquettes premium pour la culture. Paiement à la livraison dans les 58 wilayas d'Algérie.",
    links: "Boutique",
    contact: "Contact",
    rights: "Tous droits réservés.",
    builtFree: "Fait avec Next.js + MongoDB",
    followUs: "Suivez-nous",
  },
  admin: {
    title: "Admin",
    login: "Connexion admin",
    password: "Mot de passe",
    signIn: "Se connecter",
    signingIn: "Connexion…",
    wrongPassword: "Mot de passe incorrect",
    logout: "Déconnexion",
    dashboard: "Tableau de bord",
    products: "Produits",
    orders: "Commandes",
    backToStore: "Retour à la boutique",
    totalProducts: "Produits",
    totalOrders: "Commandes",
    pendingOrders: "En attente",
    revenue: "Revenu (livrées)",
    recentOrders: "Commandes récentes",
    addProduct: "Ajouter un produit",
    editProduct: "Modifier le produit",
    newProduct: "Nouveau produit",
    name: "Nom",
    slug: "Slug (URL)",
    slugHint: "Laissez vide pour générer depuis le nom",
    description: "Description",
    price: "Prix (DA)",
    oldPrice: "Ancien prix (optionnel)",
    category: "Catégorie",
    images: "Liens d'images",
    imagesHint: "Collez des liens directs (https://…). La 1ère image est la couverture.",
    addImage: "Ajouter une image",
    imageUrl: "https://exemple.com/casquette.jpg",
    colors: "Couleurs",
    colorsHint: "Séparées par des virgules, ex. Noir, Blanc, Rouge",
    sizes: "Tailles",
    sizesHint: "Séparées par des virgules, ex. S, M, L ou laissez pour Taille unique",
    stock: "Stock",
    featured: "Mettre en avant",
    save: "Enregistrer",
    saving: "Enregistrement…",
    cancel: "Annuler",
    delete: "Supprimer",
    confirmDelete: "Supprimer ce produit ?",
    noProducts: "Aucun produit. Ajoutez votre première casquette !",
    edit: "Modifier",
    preview: "Aperçu",
    orderCol: "Commande",
    customerCol: "Client",
    phoneCol: "Téléphone",
    wilayaCol: "Wilaya",
    totalCol: "Total",
    statusCol: "Statut",
    dateCol: "Date",
    actionsCol: "Actions",
    noOrders: "Aucune commande.",
    viewDetails: "Détails",
    updateStatus: "Mettre à jour",
    items: "Articles",
    saved: "Enregistré",
  },
};

const ar: Dictionary = {
  nav: { home: "الرئيسية", shop: "المتجر", cart: "السلة", search: "بحث", menu: "القائمة", admin: "الإدارة" },
  common: {
    brand: "TOPCAP",
    tagline: "ثقافة فوق الرأس",
    currency: "دج",
    addToCart: "أضف إلى السلة",
    soldOut: "نفذت الكمية",
    outOfStock: "غير متوفر",
    inStock: "متوفر",
    viewAll: "عرض الكل",
    new: "جديد",
    sale: "تخفيض",
    from: "ابتداءً من",
    quantity: "الكمية",
    size: "المقاس",
    color: "اللون",
    oneSize: "مقاس واحد",
    loading: "جارٍ التحميل…",
    backToShop: "العودة للمتجر",
    free: "مجاني",
  },
  home: {
    heroKicker: "تشكيلة جديدة",
    heroTitleA: "قبعات",
    heroTitleB: "تصنع الفرق",
    heroSub: "قبعات سناباك وتراكر وداد هات فاخرة. مختارة لشوارع الجزائر. الدفع عند الاستلام، 58 ولاية.",
    shopNow: "تسوق الآن",
    featured: "مميزة",
    featuredSub: "اختيارنا لك",
    categories: "حسب النمط",
    newDrops: "وصل حديثاً",
    newDropsSub: "أحدث القطع",
    marquee: ["ستايل حر", "الدفع عند الاستلام", "58 ولاية", "جديد كل أسبوع", "قبعات فاخرة"],
    perk1Title: "الدفع عند الاستلام",
    perk1Sub: "ادفع عند الوصول",
    perk2Title: "58 ولاية",
    perk2Sub: "توصيل لكل الوطن",
    perk3Title: "جودة عالية",
    perk3Sub: "مصنوعة لتدوم",
  },
  shop: {
    title: "كل القبعات",
    resultsCount: (n) => `${n} منتج`,
    all: "الكل",
    sortBy: "ترتيب",
    sortNew: "الأحدث",
    sortPriceAsc: "السعر: تصاعدي",
    sortPriceDesc: "السعر: تنازلي",
    searchPlaceholder: "ابحث عن قبعة…",
    empty: "لا توجد قبعات",
    emptyHint: "جرّب بحثاً أو فئة أخرى.",
  },
  product: {
    description: "الوصف",
    details: "التفاصيل",
    related: "قد يعجبك أيضاً",
    chooseSize: "اختر المقاس",
    chooseColor: "اختر اللون",
    addedToCart: "تمت الإضافة إلى السلة",
    notFound: "المنتج غير موجود",
  },
  cart: {
    title: "سلتك",
    empty: "سلتك فارغة",
    emptyHint: "لم تُضِف أي قبعة بعد.",
    subtotal: "المجموع الفرعي",
    shipping: "التوصيل",
    shippingAtCheckout: "يُحسب عند الدفع",
    total: "الإجمالي",
    checkout: "إتمام الطلب",
    remove: "حذف",
    continue: "متابعة التسوق",
    items: (n) => `${n} منتج`,
  },
  checkout: {
    title: "إتمام الطلب",
    contact: "معلومات التوصيل",
    fullName: "الاسم الكامل",
    phone: "رقم الهاتف",
    wilaya: "الولاية",
    selectWilaya: "اختر ولايتك",
    address: "العنوان",
    notes: "ملاحظات (اختياري)",
    notesPlaceholder: "هل من معلومة إضافية؟",
    deliveryMethod: "التوصيل",
    homeDelivery: "التوصيل إلى المنزل",
    summary: "ملخص الطلب",
    placeOrder: "تأكيد الطلب",
    placing: "جارٍ الإرسال…",
    cod: "الدفع عند الاستلام",
    codNote: "ادفع نقداً عند استلام طلبك. سنتصل بك للتأكيد.",
    required: "هذا الحقل مطلوب",
    invalidPhone: "أدخل رقم هاتف صحيح",
    emptyCart: "سلتك فارغة",
    errorGeneric: "حدث خطأ. حاول مرة أخرى.",
  },
  order: {
    confirmedTitle: "تم تأكيد الطلب!",
    confirmedSub: "شكراً لطلبك.",
    orderNumber: "رقم الطلب",
    weWillCall: "سنتصل بك قريباً لتأكيد التوصيل.",
    summary: "ملخص الطلب",
    customer: "التوصيل إلى",
    keepShopping: "متابعة التسوق",
    statusLabel: "الحالة",
    notFound: "الطلب غير موجود",
  },
  status: {
    pending: "قيد الانتظار",
    confirmed: "مؤكد",
    shipped: "تم الشحن",
    delivered: "تم التوصيل",
    cancelled: "ملغى",
  },
  footer: {
    about: "قبعات فاخرة للثقافة. الدفع عند الاستلام في كل ولايات الجزائر الـ58.",
    links: "المتجر",
    contact: "اتصل بنا",
    rights: "كل الحقوق محفوظة.",
    builtFree: "صُنع بـ Next.js و MongoDB",
    followUs: "تابعنا",
  },
  admin: {
    title: "الإدارة",
    login: "دخول الإدارة",
    password: "كلمة المرور",
    signIn: "دخول",
    signingIn: "جارٍ الدخول…",
    wrongPassword: "كلمة المرور خاطئة",
    logout: "خروج",
    dashboard: "لوحة التحكم",
    products: "المنتجات",
    orders: "الطلبات",
    backToStore: "العودة للمتجر",
    totalProducts: "المنتجات",
    totalOrders: "الطلبات",
    pendingOrders: "قيد الانتظار",
    revenue: "الإيرادات (المُسلّمة)",
    recentOrders: "أحدث الطلبات",
    addProduct: "إضافة منتج",
    editProduct: "تعديل المنتج",
    newProduct: "منتج جديد",
    name: "الاسم",
    slug: "الرابط (Slug)",
    slugHint: "اتركه فارغاً ليُولّد من الاسم",
    description: "الوصف",
    price: "السعر (دج)",
    oldPrice: "السعر القديم (اختياري)",
    category: "الفئة",
    images: "روابط الصور",
    imagesHint: "الصق روابط صور مباشرة (https://…). أول صورة هي الغلاف.",
    addImage: "إضافة صورة",
    imageUrl: "https://example.com/cap.jpg",
    colors: "الألوان",
    colorsHint: "مفصولة بفواصل، مثال: أسود، أبيض، أحمر",
    sizes: "المقاسات",
    sizesHint: "مفصولة بفواصل، مثال: S, M, L أو اتركها لمقاس واحد",
    stock: "المخزون",
    featured: "إبراز في الرئيسية",
    save: "حفظ",
    saving: "جارٍ الحفظ…",
    cancel: "إلغاء",
    delete: "حذف",
    confirmDelete: "حذف هذا المنتج؟",
    noProducts: "لا توجد منتجات. أضف أول قبعة!",
    edit: "تعديل",
    preview: "معاينة",
    orderCol: "الطلب",
    customerCol: "العميل",
    phoneCol: "الهاتف",
    wilayaCol: "الولاية",
    totalCol: "الإجمالي",
    statusCol: "الحالة",
    dateCol: "التاريخ",
    actionsCol: "إجراءات",
    noOrders: "لا توجد طلبات.",
    viewDetails: "تفاصيل",
    updateStatus: "تحديث",
    items: "المنتجات",
    saved: "تم الحفظ",
  },
};

const DICTIONARIES: Record<Locale, Dictionary> = { ar, fr, en };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? fr;
}
