import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Check,
  Instagram,
  Languages,
  Menu,
  Minus,
  Moon,
  Package,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sun,
  Trash2,
  Truck,
  X,
} from "lucide-react";

import {
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type SyntheticEvent,
} from "react";

type Language = "en" | "ru";
type Theme = "light" | "dark";

type Category =
  | "ALL"
  | "TEES"
  | "OUTERWEAR"
  | "BOTTOMS"
  | "ACCESSORIES";

type ProductCategory = Exclude<Category, "ALL">;

interface Product {
  id: number;
  name: Record<Language, string>;
  category: ProductCategory;
  price: number;
  label: string;
  image: string;
}

interface CartItem extends Product {
  quantity: number;
}

interface LocalizedUiLabels {
  categories: Record<Category, string>;
  productTags: Record<number, string>;
  collection: {
    badgeTitle: string;
    badgeSubtitle: string;
    series1Label: string;
    series1Title: string;
    series2Label: string;
    series2Title: string;
  };
  footerBottom: string;
}

const categories: Category[] = [
  "ALL",
  "TEES",
  "OUTERWEAR",
  "BOTTOMS",
  "ACCESSORIES",
];

const products: Product[] = [
  {
    id: 1,
    name: {
      en: "NORTH DIVISION OVERSIZED TEE",
      ru: "ОВЕРСАЙЗ-ФУТБОЛКА NORTH DIVISION",
    },
    category: "TEES",
    price: 85,
    label: "NEW DROP",
    image: "/images/tee-black.jpg",
  },
  {
    id: 2,
    name: {
      en: "COORDINATE WASHED TEE",
      ru: "ВАРЁНАЯ ФУТБОЛКА COORDINATE",
    },
    category: "TEES",
    price: 79,
    label: "SUMMER 001",
    image: "/images/tee-gray.jpg",
  },
  {
    id: 3,
    name: {
      en: "FIELD UTILITY SHIRT",
      ru: "ФУНКЦИОНАЛЬНАЯ РУБАШКА FIELD",
    },
    category: "OUTERWEAR",
    price: 145,
    label: "LIMITED",
    image: "/images/shirt.jpg",
  },
  {
    id: 4,
    name: {
      en: "GEO TECH HOODIE",
      ru: "ТЕХНИЧЕСКОЕ ХУДИ GEO",
    },
    category: "OUTERWEAR",
    price: 160,
    label: "NEW",
    image: "/images/hoodie.jpg",
  },
  {
    id: 5,
    name: {
      en: "ORBITAL CARGO TROUSERS",
      ru: "КАРГО-БРЮКИ ORBITAL",
    },
    category: "BOTTOMS",
    price: 135,
    label: "IN STOCK",
    image: "/images/cargo.jpg",
  },
  {
    id: 6,
    name: {
      en: "NORTH FIELD SHORTS",
      ru: "ШОРТЫ NORTH FIELD",
    },
    category: "BOTTOMS",
    price: 95,
    label: "SUMMER 001",
    image: "/images/shorts.jpg",
  },
  {
    id: 7,
    name: {
      en: "DIVISION CAP",
      ru: "КЕПКА DIVISION",
    },
    category: "ACCESSORIES",
    price: 45,
    label: "ESSENTIAL",
    image: "/images/cap.jpg",
  },
  {
    id: 8,
    name: {
      en: "NORTH UTILITY BAG",
      ru: "ФУНКЦИОНАЛЬНАЯ СУМКА NORTH",
    },
    category: "ACCESSORIES",
    price: 65,
    label: "NEW",
    image: "/images/bag.jpg",
  },
];

const translations = {
  en: {
    navigation: {
      shop: "Shop",
      collection: "Collection",
      about: "About",
      contact: "Contact",
    },
    hero: {
      season: "Summer drop 001 / 2026",
      presents: "North Division presents",
      title1: "Built for",
      title2: "the North.",
      title3: "Made for",
      title4: "Everywhere.",
      description:
        "Functional menswear created for the city, travel and changing environments. Technical materials, relaxed silhouettes and northern aesthetics.",
      shop: "Shop clothing",
      lookbook: "Lookbook",
      scroll: "Scroll to explore",
      campaign: "Male campaign 001",
      uniform: "Technical street uniform",
      imageAlt: "Male model wearing NORTH clothing",
    },
    services: [
      {
        title: "Worldwide delivery",
        text: "Worldwide order delivery",
      },
      {
        title: "14 day returns",
        text: "Returns and exchanges within 14 days",
      },
      {
        title: "Secure payment",
        text: "Secure payment and order protection",
      },
      {
        title: "Premium package",
        text: "Signature NORTH packaging",
      },
    ],
    shop: {
      label: "Current release / 001",
      title: "Shop the drop",
      added: "added to your shopping bag",
      add: "Add to shopping bag",
    },
    collection: {
      label: "Visual archive / Summer 2026",
      title: "Collection lookbook",
      description:
        "A black, graphite and grey wardrobe featuring technical prints, coordinates and functional details.",
      series1:
        "Technical fabrics, relaxed forms and graphics inspired by northern landscapes.",
      series2:
        "Clothing designed for movement, the city and rapidly changing weather.",
      imageAlt: "NORTH Summer 2026 collection lookbook",
    },
    about: {
      label: "North Division / Manifesto",
      title1: "Beyond trends.",
      title2: "Built for tomorrow.",
      description:
        "NORTH creates clothing at the intersection of technical design, street culture and northern architecture. Every piece is part of one system: a clean silhouette, functional construction and distinctive graphics.",
      design: "Functional design",
      collection: "Summer collection",
    },
    cart: {
      title: "Shopping bag",
      selected: "items selected",
      empty: "Your shopping bag is empty.",
      continue: "Continue shopping",
      total: "Total",
      checkout: "Checkout now",
      success: "Order successfully placed",
      remove: "Remove product",
      increase: "Increase quantity",
      decrease: "Decrease quantity",
      close: "Close shopping bag",
    },
    footer: {
      label: "North Division © 2026",
      title1: "Stay North.",
      title2: "Move forward.",
      description:
        "Subscribe for early access to new collections, private drops and NORTH materials.",
      email: "Your email",
      action: "Subscribe",
      success: "Subscription completed",
    },
    controls: {
      openMenu: "Open menu",
      closeMenu: "Close menu",
      openCart: "Open shopping bag",
      theme: "Change theme",
      language: "Change language",
      top: "Back to top",
    },
  },

  ru: {
    navigation: {
      shop: "Магазин",
      collection: "Коллекция",
      about: "О бренде",
      contact: "Контакты",
    },
    hero: {
      season: "Летняя коллекция 001 / 2026",
      presents: "North Division представляет",
      title1: "Создано для",
      title2: "Севера.",
      title3: "Подходит",
      title4: "для всего мира.",
      description:
        "Функциональная мужская одежда для города, путешествий и меняющейся среды. Технические материалы, свободные силуэты и северная эстетика.",
      shop: "Смотреть одежду",
      lookbook: "Лукбук",
      scroll: "Листайте ниже",
      campaign: "Мужская кампания 001",
      uniform: "Техническая уличная форма",
      imageAlt: "Модель в одежде NORTH",
    },
    services: [
      {
        title: "Доставка по всему миру",
        text: "Международная доставка заказов",
      },
      {
        title: "Возврат 14 дней",
        text: "Возврат и обмен в течение 14 дней",
      },
      {
        title: "Безопасная оплата",
        text: "Защищённая оплата и защита заказа",
      },
      {
        title: "Премиальная упаковка",
        text: "Фирменная упаковка NORTH",
      },
    ],
    shop: {
      label: "Текущий релиз / 001",
      title: "Товары коллекции",
      added: "добавлен в корзину",
      add: "Добавить в корзину",
    },
    collection: {
      label: "Визуальный архив / Лето 2026",
      title: "Лукбук коллекции",
      description:
        "Чёрный, графитовый и серый гардероб с техническими принтами, координатами и функциональными деталями.",
      series1:
        "Технические ткани, свободные формы и графика, вдохновлённая северными ландшафтами.",
      series2:
        "Одежда для движения, города и быстро меняющихся погодных условий.",
      imageAlt: "Лукбук летней коллекции NORTH 2026",
    },
    about: {
      label: "North Division / Манифест",
      title1: "Вне трендов.",
      title2: "Создано для будущего.",
      description:
        "NORTH создаёт одежду на пересечении технического дизайна, уличной культуры и северной архитектуры. Каждый предмет является частью единой системы: простой силуэт, функциональная конструкция и узнаваемая графика.",
      design: "Функциональный дизайн",
      collection: "Летняя коллекция",
    },
    cart: {
      title: "Корзина",
      selected: "товаров выбрано",
      empty: "Ваша корзина пока пуста.",
      continue: "Продолжить покупки",
      total: "Итого",
      checkout: "Оформить заказ",
      success: "Заказ успешно оформлен",
      remove: "Удалить товар",
      increase: "Увеличить количество",
      decrease: "Уменьшить количество",
      close: "Закрыть корзину",
    },
    footer: {
      label: "North Division © 2026",
      title1: "Оставайся на Севере.",
      title2: "Двигайся вперёд.",
      description:
        "Подпишитесь и получите ранний доступ к новым коллекциям, закрытым дропам и материалам NORTH.",
      email: "Ваш email",
      action: "Подписаться",
      success: "Подписка оформлена",
    },
    controls: {
      openMenu: "Открыть меню",
      closeMenu: "Закрыть меню",
      openCart: "Открыть корзину",
      theme: "Изменить тему",
      language: "Изменить язык",
      top: "Наверх",
    },
  },
} as const;

const localizedLabels: Record<Language, LocalizedUiLabels> = {
  en: {
    categories: {
      ALL: "All",
      TEES: "Tees",
      OUTERWEAR: "Outerwear",
      BOTTOMS: "Bottoms",
      ACCESSORIES: "Accessories",
    },
    productTags: {
      1: "NEW DROP",
      2: "SUMMER 001",
      3: "LIMITED",
      4: "NEW",
      5: "IN STOCK",
      6: "SUMMER 001",
      7: "ESSENTIAL",
      8: "NEW",
    },
    collection: {
      badgeTitle: "SUMMER DROP 001",
      badgeSubtitle: "BUILT FOR THE NORTH. MADE FOR EVERYWHERE.",
      series1Label: "SERIES 01",
      series1Title: "SYNTHETIC HORIZONS",
      series2Label: "SERIES 02",
      series2Title: "KINETIC FORM",
    },
    footerBottom: "BUILT FOR EVERYWHERE",
  },
  ru: {
    categories: {
      ALL: "Все",
      TEES: "Футболки",
      OUTERWEAR: "Верхняя одежда",
      BOTTOMS: "Брюки и шорты",
      ACCESSORIES: "Аксессуары",
    },
    productTags: {
      1: "НОВЫЙ ДРОП",
      2: "ЛЕТО 001",
      3: "ЛИМИТИРОВАНО",
      4: "НОВИНКА",
      5: "В НАЛИЧИИ",
      6: "ЛЕТО 001",
      7: "БАЗОВАЯ МОДЕЛЬ",
      8: "НОВИНКА",
    },
    collection: {
      badgeTitle: "ЛЕТНИЙ ДРОП 001",
      badgeSubtitle: "СОЗДАНО ДЛЯ СЕВЕРА. ПОДХОДИТ ДЛЯ ВСЕГО МИРА.",
      series1Label: "СЕРИЯ 01",
      series1Title: "СИНТЕТИЧЕСКИЕ ГОРИЗОНТЫ",
      series2Label: "СЕРИЯ 02",
      series2Title: "КИНЕТИЧЕСКАЯ ФОРМА",
    },
    footerBottom: "СОЗДАНО ДЛЯ ВСЕГО МИРА",
  },
};

const serviceIcons = [Truck, RotateCcw, ShieldCheck, Package];

function handleImageError(event: SyntheticEvent<HTMLImageElement>): void {
  const image = event.currentTarget;

  image.onerror = null;
  image.src =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="900" height="1100">
        <rect width="100%" height="100%" fill="#d9d9d9"/>
        <text
          x="50%"
          y="48%"
          dominant-baseline="middle"
          text-anchor="middle"
          font-family="Arial, sans-serif"
          font-size="44"
          font-weight="700"
          fill="#111111"
        >
          NØRTH
        </text>
        <text
          x="50%"
          y="54%"
          dominant-baseline="middle"
          text-anchor="middle"
          font-family="Arial, sans-serif"
          font-size="17"
          fill="#555555"
        >
          IMAGE NOT FOUND
        </text>
      </svg>
    `);
}

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href="#home"
      onClick={onClick}
      className="font-orbitron flex shrink-0 items-start text-xl font-black tracking-[0.16em] sm:text-2xl"
      aria-label="NORTH"
    >
      NØRTH
      <span className="-mt-1 ml-1 text-xs">˚</span>
    </a>
  );
}

interface HeaderProps {
  language: Language;
  theme: Theme;
  cartCount: number;
  onOpenCart: () => void;
  onToggleLanguage: () => void;
  onToggleTheme: () => void;
}

function Header({
  language,
  theme,
  cartCount,
  onOpenCart,
  onToggleLanguage,
  onToggleTheme,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = translations[language];

  const navigationItems = [
    { href: "#shop", title: t.navigation.shop },
    { href: "#collection", title: t.navigation.collection },
    { href: "#about", title: t.navigation.about },
    { href: "#contact", title: t.navigation.contact },
  ];

  useEffect(() => {
    document.body.classList.toggle("navigation-open", menuOpen);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    if (menuOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.classList.remove("navigation-open");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="site-header fixed left-0 top-0 z-40 w-full border-b backdrop-blur-md">
        <div className="site-container header-inner flex h-20 items-center justify-between gap-3">
          <Logo />

          <nav className="hidden items-center gap-8 text-[10px] font-semibold uppercase tracking-[0.2em] lg:flex">
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link transition-opacity hover:opacity-50"
              >
                {item.title}
              </a>
            ))}
          </nav>

          <div className="header-actions flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onToggleLanguage}
              className="control-button language-button flex h-10 items-center gap-2 border px-3 text-[9px] font-bold uppercase tracking-[0.16em]"
              aria-label={t.controls.language}
              title={t.controls.language}
            >
              <Languages size={15} strokeWidth={1.5} />
              <span>{language === "en" ? "RU" : "EN"}</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="control-button flex h-10 w-10 items-center justify-center border"
              aria-label={t.controls.theme}
              title={t.controls.theme}
            >
              {theme === "light" ? (
                <Moon size={17} strokeWidth={1.5} />
              ) : (
                <Sun size={17} strokeWidth={1.5} />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="header-icon-button relative flex h-10 w-10 items-center justify-center transition-opacity hover:opacity-50"
              aria-label={t.controls.openCart}
              title={t.controls.openCart}
            >
              <ShoppingBag size={21} strokeWidth={1.5} />

              {cartCount > 0 && (
                <span className="cart-count absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-bold">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="header-icon-button flex h-10 w-10 items-center justify-center lg:hidden"
              aria-label={t.controls.openMenu}
              title={t.controls.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              <Menu size={23} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="mobile-menu fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-label={t.controls.openMenu}
        >
          <div className="site-container flex h-20 items-center justify-between border-b">
            <Logo onClick={() => setMenuOpen(false)} />

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="close-button flex h-11 w-11 items-center justify-center"
              aria-label={t.controls.closeMenu}
            >
              <X size={25} strokeWidth={1.5} />
            </button>
          </div>

          <nav className="site-container font-orbitron flex flex-col py-8 text-[clamp(1.6rem,8vw,3rem)] font-bold uppercase tracking-[0.05em]">
            {navigationItems.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="mobile-nav-link flex items-center justify-between gap-4 border-b py-6"
              >
                <span className="min-w-0 break-words">{item.title}</span>
                <span className="flex shrink-0 items-center gap-4">
                  <span className="text-[9px] font-medium tracking-[0.2em] opacity-40">
                    0{index + 1}
                  </span>
                  <ArrowRight size={22} strokeWidth={1.4} />
                </span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}

interface HeroProps {
  language: Language;
}

function Hero({ language }: HeroProps) {
  const t = translations[language];

  return (
    <section
      id="home"
      className="hero-section grid min-h-0 scroll-mt-20 grid-cols-1 pt-20 lg:min-h-screen lg:grid-cols-2"
    >
      <div className="hero-copy site-container flex flex-col justify-between border-b py-9 sm:py-12 lg:border-b-0 lg:border-r lg:py-14">
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="micro-text">{t.hero.season}</p>
            <p className="micro-text mt-2">55.7558° N, 37.6173° E</p>
          </div>

          <div
            className="corner-mark h-10 w-10 shrink-0 border-r border-t"
            aria-hidden="true"
          />
        </div>

        <div className="hero-content py-14 sm:py-16 lg:py-10">
          <p className="hero-label mb-5 text-[10px] font-semibold uppercase tracking-[0.25em]">
            {t.hero.presents}
          </p>

          <h1
            className={`hero-title font-orbitron font-black uppercase leading-[0.96] ${
              language === "ru" ? "hero-title--ru" : ""
            }`}
          >
            <span className="block">{t.hero.title1}</span>
            <span className="block">{t.hero.title2}</span>
            <span className="outline-title block">{t.hero.title3}</span>
            <span className="block">{t.hero.title4}</span>
          </h1>

          <p className="secondary-text mt-7 max-w-xl text-sm leading-7 sm:mt-8 sm:text-base">
            {t.hero.description}
          </p>

          <div className="hero-actions mt-8 flex flex-wrap gap-3 sm:mt-9">
            <a
              href="#shop"
              className="hero-cta primary-button group flex items-center justify-between gap-5 px-6 py-4 text-[10px] font-bold uppercase tracking-[0.16em] sm:w-auto sm:px-7 sm:text-[11px] sm:tracking-[0.18em]"
            >
              <span>{t.hero.shop}</span>
              <ArrowRight
                size={17}
                strokeWidth={1.5}
                className="shrink-0 transition-transform group-hover:translate-x-1"
              />
            </a>

            <a
              href="#collection"
              className="secondary-button flex items-center justify-center gap-5 border px-6 py-4 text-[10px] font-bold uppercase tracking-[0.16em] sm:w-auto sm:px-7 sm:text-[11px] sm:tracking-[0.18em]"
            >
              {t.hero.lookbook}
            </a>
          </div>
        </div>

        <a
          href="#services"
          className="secondary-text flex w-fit items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.22em] transition-opacity hover:opacity-50"
        >
          {t.hero.scroll}
          <ArrowDown size={15} strokeWidth={1.5} />
        </a>
      </div>

      <div className="hero-image-wrapper relative overflow-hidden">
        <img
          src="/images/hero-man.jpg"
          alt=""
          aria-hidden="true"
          onError={handleImageError}
          className="hero-background absolute inset-0 h-full w-full object-cover grayscale"
        />

        <img
          src="/images/hero-man.jpg"
          alt={t.hero.imageAlt}
          onError={handleImageError}
          className="hero-model absolute inset-0 z-10 h-full w-full"
        />

        <div
          className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/30 via-transparent to-black/5"
          aria-hidden="true"
        />

        <div className="hero-campaign absolute left-5 top-5 z-30 max-w-[calc(100%-2.5rem)] border border-white/50 bg-black/30 px-4 py-3 text-white backdrop-blur-md sm:bottom-6 sm:left-6 sm:top-auto sm:px-5 sm:py-4">
          <p className="text-[8px] font-semibold uppercase tracking-[0.2em] sm:text-[9px] sm:tracking-[0.22em]">
            {t.hero.campaign}
          </p>
          <p className="mt-2 text-[7px] uppercase tracking-[0.16em] text-white/65 sm:text-[8px] sm:tracking-[0.18em]">
            {t.hero.uniform}
          </p>
        </div>

        <div
          className="absolute right-5 top-5 z-30 h-10 w-10 border-r border-t border-white sm:right-6 sm:top-6 sm:h-14 sm:w-14"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-5 right-5 z-30 h-10 w-10 border-b border-r border-white sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}

interface ServicesProps {
  language: Language;
}

function Services({ language }: ServicesProps) {
  const services = translations[language].services;

  return (
    <section id="services" className="section-border scroll-mt-20 border-y">
      <div className="site-container service-grid grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
        {services.map((service, index) => {
          const Icon = serviceIcons[index];

          return (
            <article
              key={service.title}
              className="service-item flex items-start gap-5 border-b py-8 sm:px-6 xl:py-10"
            >
              <Icon size={24} strokeWidth={1.3} className="shrink-0" />
              <div className="min-w-0">
                <h3 className="text-[10px] font-bold uppercase leading-5 tracking-[0.18em]">
                  {service.title}
                </h3>
                <p className="secondary-text mt-2 text-xs leading-5">
                  {service.text}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

interface ShopProps {
  language: Language;
  onAddToCart: (product: Product) => void;
}

function Shop({ language, onAddToCart }: ShopProps) {
  const [category, setCategory] = useState<Category>("ALL");
  const t = translations[language];
  const labels = localizedLabels[language];

  const filteredProducts = useMemo(() => {
    if (category === "ALL") {
      return products;
    }

    return products.filter((product) => product.category === category);
  }, [category]);

  return (
    <section id="shop" className="section-space scroll-mt-20">
      <div className="site-container">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="micro-text">{t.shop.label}</p>
            <h2 className="section-title mt-4">{t.shop.title}</h2>
          </div>

          <div
            className="category-scroll flex max-w-full gap-2 overflow-x-auto pb-2"
            role="group"
            aria-label={t.shop.title}
          >
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`category-button shrink-0 border px-4 py-3 text-[9px] font-bold uppercase tracking-[0.18em] ${
                  item === category ? "category-active" : ""
                }`}
                aria-pressed={item === category}
              >
                {labels.categories[item]}
              </button>
            ))}
          </div>
        </div>

        <div className="product-grid mt-12 grid grid-cols-1 gap-x-5 gap-y-14 sm:grid-cols-2 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <article key={product.id} className="product-card group">
              <div className="product-image relative aspect-[4/5] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name[language]}
                  loading="lazy"
                  onError={handleImageError}
                  className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-[1.035] group-hover:grayscale-0"
                />

                <span className="product-tag absolute left-4 top-4 max-w-[calc(100%-2rem)] px-3 py-2 text-[8px] font-bold uppercase leading-4 tracking-[0.18em]">
                  {labels.productTags[product.id] ?? product.label}
                </span>

                <span className="product-brand absolute bottom-4 left-4 bg-black px-3 py-2 text-[8px] font-semibold uppercase tracking-[0.2em] text-white">
                  NØRTH DIVISION
                </span>

                <button
                  type="button"
                  onClick={() => onAddToCart(product)}
                  className="product-add absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center"
                  aria-label={`${t.shop.add}: ${product.name[language]}`}
                  title={t.shop.add}
                >
                  <Plus size={18} strokeWidth={1.5} />
                </button>
              </div>

              <div className="flex items-start justify-between gap-5 pt-4">
                <div className="min-w-0">
                  <p className="micro-text">{labels.categories[product.category]}</p>
                  <h3 className="mt-2 text-[11px] font-bold uppercase leading-5 tracking-[0.08em]">
                    {product.name[language]}
                  </h3>
                </div>
                <span className="shrink-0 text-sm font-semibold">
                  ${product.price}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

interface CollectionProps {
  language: Language;
}

function Collection({ language }: CollectionProps) {
  const t = translations[language].collection;
  const labels = localizedLabels[language].collection;

  return (
    <section
      id="collection"
      className="section-space section-border scroll-mt-20 border-y"
    >
      <div className="site-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="micro-text">{t.label}</p>
            <h2 className="section-title mt-4">{t.title}</h2>
          </div>

          <p className="secondary-text max-w-lg text-sm leading-7">
            {t.description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-[1.45fr_0.55fr]">
          <div className="lookbook-image product-image relative min-h-[520px] overflow-hidden sm:min-h-[650px] lg:min-h-[760px]">
            <img
              src="/images/lookbook.jpg"
              alt={t.imageAlt}
              onError={handleImageError}
              className="absolute inset-0 h-full w-full object-cover grayscale transition duration-700 hover:scale-[1.015] hover:grayscale-0"
            />

            <div className="pointer-events-none absolute inset-0 bg-black/10" />

            <div className="lookbook-label absolute bottom-4 left-4 right-4 p-4 sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-md sm:p-5">
              <p className="font-orbitron text-xs font-bold uppercase tracking-[0.12em] sm:text-sm sm:tracking-[0.14em]">
                {labels.badgeTitle}
              </p>
              <p className="secondary-text mt-2 text-[7px] uppercase leading-4 tracking-[0.16em] sm:text-[8px] sm:tracking-[0.2em]">
                {labels.badgeSubtitle}
              </p>
            </div>
          </div>

          <div className="collection-series grid min-h-[500px] grid-rows-2 gap-4 lg:min-h-0">
            <article className="flex flex-col justify-between bg-black p-6 text-white sm:p-8">
              <p className="text-[9px] uppercase tracking-[0.22em] text-white/40">
                {labels.series1Label}
              </p>
              <div>
                <h3 className="font-orbitron text-lg font-bold uppercase leading-7 tracking-[0.08em] sm:text-xl sm:tracking-[0.1em]">
                  {labels.series1Title}
                </h3>
                <p className="mt-4 text-sm leading-6 text-white/55">
                  {t.series1}
                </p>
              </div>
            </article>

            <article className="collection-card flex flex-col justify-between border p-6 sm:p-8">
              <p className="micro-text">{labels.series2Label}</p>
              <div>
                <h3 className="font-orbitron text-lg font-bold uppercase leading-7 tracking-[0.08em] sm:text-xl sm:tracking-[0.1em]">
                  {labels.series2Title}
                </h3>
                <p className="secondary-text mt-4 text-sm leading-6">
                  {t.series2}
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

interface AboutProps {
  language: Language;
}

function About({ language }: AboutProps) {
  const t = translations[language].about;

  return (
    <section
      id="about"
      className="section-border grid scroll-mt-20 grid-cols-1 border-b lg:grid-cols-2"
    >
      <div className="site-container section-space border-b lg:border-b-0 lg:border-r">
        <p className="micro-text">{t.label}</p>
        <h2 className="section-title mt-5 max-w-3xl leading-[1.05]">
          {t.title1}
          <span className="block">{t.title2}</span>
        </h2>
      </div>

      <div className="site-container section-space flex flex-col justify-center">
        <p className="secondary-text max-w-2xl text-sm leading-8 sm:text-base">
          {t.description}
        </p>

        <div className="section-border mt-10 grid grid-cols-1 gap-8 border-t pt-8 min-[420px]:grid-cols-2">
          <div>
            <strong className="font-orbitron text-3xl font-black">100%</strong>
            <p className="micro-text mt-2">{t.design}</p>
          </div>
          <div>
            <strong className="font-orbitron text-3xl font-black">001</strong>
            <p className="micro-text mt-2">{t.collection}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

interface CartDrawerProps {
  language: Language;
  open: boolean;
  cart: CartItem[];
  onClose: () => void;
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
  onRemove: (id: number) => void;
  onCheckout: () => void;
}

function CartDrawer({
  language,
  open,
  cart,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
}: CartDrawerProps) {
  const t = translations[language].cart;
  const labels = localizedLabels[language];

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50" role="presentation">
      <button
        type="button"
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
        aria-label={t.close}
      />

      <aside
        className="cart-drawer absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >
        <div className="section-border flex items-center justify-between border-b p-5 sm:p-6">
          <div>
            <h2
              id="cart-title"
              className="font-orbitron text-lg font-bold uppercase tracking-[0.12em]"
            >
              {t.title}
            </h2>
            <p className="micro-text mt-2">
              {cartCount} {t.selected}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="close-button flex h-10 w-10 items-center justify-center"
            aria-label={t.close}
          >
            <X size={23} strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {cart.length === 0 ? (
            <div className="flex h-full min-h-[20rem] flex-col items-center justify-center text-center">
              <ShoppingBag
                size={44}
                strokeWidth={1.1}
                className="secondary-text"
              />
              <p className="secondary-text mt-5 text-sm">{t.empty}</p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 border-b pb-1 text-[9px] font-bold uppercase tracking-[0.2em]"
              >
                {t.continue}
              </button>
            </div>
          ) : (
            <div className="section-border divide-y">
              {cart.map((item) => (
                <article
                  key={item.id}
                  className="cart-item grid grid-cols-[78px_1fr] gap-4 py-5 first:pt-0 sm:grid-cols-[90px_1fr]"
                >
                  <div className="product-image aspect-[4/5] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name[language]}
                      onError={handleImageError}
                      className="h-full w-full object-cover grayscale"
                    />
                  </div>

                  <div className="flex min-w-0 flex-col">
                    <div className="flex justify-between gap-3">
                      <div className="min-w-0">
                        <p className="micro-text">
                          {labels.categories[item.category]}
                        </p>
                        <h3 className="mt-2 break-words text-[10px] font-bold uppercase leading-4 tracking-[0.06em] sm:tracking-[0.08em]">
                          {item.name[language]}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        className="secondary-text h-8 w-8 shrink-0 transition-opacity hover:opacity-50"
                        aria-label={`${t.remove}: ${item.name[language]}`}
                      >
                        <Trash2 size={16} strokeWidth={1.4} />
                      </button>
                    </div>

                    <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
                      <div className="quantity-control flex items-center border">
                        <button
                          type="button"
                          onClick={() => onDecrease(item.id)}
                          className="flex h-8 w-8 items-center justify-center"
                          aria-label={t.decrease}
                        >
                          <Minus size={13} />
                        </button>
                        <span className="min-w-7 text-center text-xs">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onIncrease(item.id)}
                          className="flex h-8 w-8 items-center justify-center"
                          aria-label={t.increase}
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <span className="text-sm font-semibold">
                        ${item.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="section-border border-t p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <span className="secondary-text text-[10px] uppercase tracking-[0.18em]">
                {t.total}
              </span>
              <strong className="font-orbitron text-xl">${total}</strong>
            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="primary-button flex w-full items-center justify-between gap-5 px-5 py-4"
            >
              <span className="text-left text-[10px] font-bold uppercase tracking-[0.18em]">
                {t.checkout}
              </span>
              <ArrowRight size={18} strokeWidth={1.5} className="shrink-0" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

interface FooterProps {
  language: Language;
  onSubscribe: () => void;
}

function Footer({ language, onSubscribe }: FooterProps) {
  const t = translations[language].footer;
  const labels = localizedLabels[language];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubscribe();
    event.currentTarget.reset();
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-20 bg-black py-20 text-white sm:py-28"
    >
      <div className="site-container grid grid-cols-1 gap-14 lg:grid-cols-2">
        <div>
          <p className="text-[9px] uppercase tracking-[0.22em] text-white/40">
            {t.label}
          </p>
          <h2 className="font-orbitron mt-5 break-words text-[clamp(2rem,4.5vw,5rem)] font-black uppercase leading-[1.03] tracking-[0.04em]">
            {t.title1}
            <span className="block">{t.title2}</span>
          </h2>
        </div>

        <div className="flex flex-col justify-end">
          <p className="max-w-md text-sm leading-7 text-white/50">
            {t.description}
          </p>

          <form
            className="mt-7 flex border-b border-white/40"
            onSubmit={handleSubmit}
          >
            <input
              type="email"
              required
              autoComplete="email"
              placeholder={t.email}
              aria-label={t.email}
              className="min-w-0 flex-1 bg-transparent py-4 text-[10px] uppercase tracking-[0.14em] text-white outline-none placeholder:text-white/30 sm:tracking-[0.18em]"
            />
            <button
              type="submit"
              className="flex h-12 w-12 shrink-0 items-center justify-center transition-opacity hover:opacity-50"
              aria-label={t.action}
            >
              <ArrowRight size={20} strokeWidth={1.5} />
            </button>
          </form>

          <div className="mt-8 flex items-center justify-between gap-5 border-t border-white/15 pt-5">
            <span className="text-[8px] uppercase leading-4 tracking-[0.18em] text-white/35 sm:tracking-[0.2em]">
              {labels.footerBottom}
            </span>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="shrink-0 transition-opacity hover:opacity-50"
            >
              <Instagram size={19} strokeWidth={1.4} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function readSavedCart(): CartItem[] {
  try {
    const savedCart = localStorage.getItem("north-cart");

    if (!savedCart) {
      return [];
    }

    const parsedCart: unknown = JSON.parse(savedCart);

    if (!Array.isArray(parsedCart)) {
      return [];
    }

    return parsedCart.filter((item): item is CartItem => {
      if (typeof item !== "object" || item === null) {
        return false;
      }

      const candidate = item as Partial<CartItem>;
      return (
        typeof candidate.id === "number" &&
        typeof candidate.quantity === "number" &&
        candidate.quantity > 0 &&
        typeof candidate.price === "number" &&
        typeof candidate.image === "string" &&
        typeof candidate.name === "object" &&
        candidate.name !== null
      );
    });
  } catch {
    return [];
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const savedLanguage = localStorage.getItem("north-language");
    return savedLanguage === "ru" ? "ru" : "en";
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem("north-theme");

    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  const [cart, setCart] = useState<CartItem[]>(readSavedCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const t = translations[language];

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("north-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem("north-language", language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem("north-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 700);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("cart-open", cartOpen);

    return () => {
      document.body.classList.remove("cart-open");
    };
  }, [cartOpen]);

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const toggleLanguage = () => {
    setLanguage((currentLanguage) =>
      currentLanguage === "en" ? "ru" : "en",
    );
  };

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "light" ? "dark" : "light",
    );
  };

  const addToCart = (product: Product) => {
    setCart((currentCart) => {
      const existingProduct = currentCart.find(
        (item) => item.id === product.id,
      );

      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });

    setToast(`${product.name[language]} ${t.shop.added}`);
  };

  const increaseQuantity = (id: number) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const decreaseQuantity = (id: number) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeItem = (id: number) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== id),
    );
  };

  const checkout = () => {
    setCart([]);
    setCartOpen(false);
    setToast(t.cart.success);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app-shell min-h-screen">
      <Header
        language={language}
        theme={theme}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onToggleLanguage={toggleLanguage}
        onToggleTheme={toggleTheme}
      />

      <main>
        <Hero language={language} />
        <Services language={language} />
        <Shop language={language} onAddToCart={addToCart} />
        <Collection language={language} />
        <About language={language} />
      </main>

      <Footer
        language={language}
        onSubscribe={() => setToast(t.footer.success)}
      />

      <CartDrawer
        language={language}
        open={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onIncrease={increaseQuantity}
        onDecrease={decreaseQuantity}
        onRemove={removeItem}
        onCheckout={checkout}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="toast-message fixed right-4 top-24 z-[70] flex max-w-[calc(100vw-2rem)] items-center gap-3 px-5 py-4 shadow-xl"
        >
          <Check size={17} className="shrink-0 text-emerald-400" />
          <span className="text-xs leading-5">{toast}</span>
        </div>
      )}

      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="scroll-top fixed bottom-5 right-5 z-30 flex h-12 w-12 items-center justify-center border"
          aria-label={t.controls.top}
          title={t.controls.top}
        >
          <ArrowUp size={19} strokeWidth={1.5} />
        </button>
      )}
    </div>
  );
}
