
"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  Car,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Flame,
  Gamepad2,
  Gem,
  Heart,
  Menu,
  Search,
  ShieldCheck,
  ShoppingCart,
  Truck,
  UserRound,
  X,
  RotateCcw,
  Star,
  PackageCheck,
  Headphones,
  Smartphone,
  House,
  ShoppingBasket,
  Handbag,
} from "lucide-react";

type Category = {
  name: string;
  image?: string;
  icon?: typeof Smartphone;
  color: string;
};

type Product = {
  id: number;
  name: string;
  image: string;
  price: number;
  mrp: number;
  off: string;
  rating: number;
  reviews: string;
};

const categories: Category[] = [
  { name: "Mobiles",  icon: Smartphone, color: "#EDE9FE" },
  { name: "Fashion", icon: Handbag, color: "#FCE7F3" },
  { name: "Electronics", image: "headphones.png", icon: Headphones, color: "#DBEAFE" },
  { name: "Home & Furniture", image: "sofa.png", icon: House, color: "#D1FAE5" },
  { name: "Beauty", image: "perfume.png", color: "#FCE7F3" },
  { name: "Appliances", image: "airfryer.png", color: "#E0E7FF" },
  { name: "Grocery", icon: ShoppingBasket, color: "#FEF3C7" },
  { name: "Toys & Games", icon: Gamepad2, color: "#EDE9FE" },
  { name: "Sports", image: "shoes.png", color: "#FFE4E6" },
  { name: "Books", icon: BookOpen, color: "#DBEAFE" },
  { name: "Jewellery", icon: Gem, color: "#FEF9C3" },
  { name: "Automotive", icon: Car, color: "#E0E7FF" },
];

const products: Product[] = [
  {
    id: 1,
    name: "Apple AirPods (2nd Gen)",
    image: "earbuds.png",
    price: 3999,
    mrp: 5999,
    off: "33% OFF",
    rating: 4.5,
    reviews: "12.4K",
  },
  {
    id: 2,
    name: "boAt Smartwatch",
    image: "smartwatch.png",
    price: 3499,
    mrp: 5999,
    off: "42% OFF",
    rating: 4.3,
    reviews: "8.3K",
  },
  {
    id: 3,
    name: "Nike Running Shoes",
    image: "shoes.png",
    price: 4999,
    mrp: 9999,
    off: "50% OFF",
    rating: 4.6,
    reviews: "6.2K",
  },
  {
    id: 4,
    name: 'Samsung 43" 4K Smart TV',
    image: "tv.png",
    price: 29999,
    mrp: 43999,
    off: "32% OFF",
    rating: 4.4,
    reviews: "1.1K",
  },
  {
    id: 5,
    name: "HP Laptop 15",
    image: "laptop.png",
    price: 54999,
    mrp: 76999,
    off: "29% OFF",
    rating: 4.5,
    reviews: "2.4K",
  },
  {
    id: 6,
    name: "Sony Headphones",
    image: "headphones.png",
    price: 5999,
    mrp: 9999,
    off: "40% OFF",
    rating: 4.7,
    reviews: "4.8K",
  },
  {
    id: 7,
    name: "Philips Air Fryer",
    image: "airfryer.png",
    price: 6499,
    mrp: 9999,
    off: "35% OFF",
    rating: 4.5,
    reviews: "3.1K",
  },
];

const money = (amount: number) =>
  `₹${amount.toLocaleString("en-IN")}`;

const asset = (file: string) => `/image/${file}`;

const links = [
  ["Today's Deals", "#deals"],
  ["Mobiles", "#categories"],
  ["Fashion", "#promos"],
  ["Electronics", "#banners"],
  ["Home & Furniture", "#promos"],
  ["Beauty", "#promos"],
  ["Toys & Games", "#categories"],
  ["Groceries", "#categories"],
  ["Sports", "#categories"],
  ["Books", "#categories"],
];

export default function HomePage() {
  const [cart, setCart] = useState<number[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [query, setQuery] = useState("");
  const [mobileSearch, setMobileSearch] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [seconds, setSeconds] = useState(8 * 3600 + 24 * 60 + 52);
  const [slide, setSlide] = useState(0);
  const [dealStart, setDealStart] = useState(0);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q
      ? products.filter((p) => p.name.toLowerCase().includes(q))
      : products;
  }, [query]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSeconds((current) => (current <= 0 ? 8 * 3600 + 24 * 60 + 52 : current - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!drawerOpen && !categoriesOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        setCategoriesOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen, categoriesOpen]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen || categoriesOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen, categoriesOpen]);

  const time = [
    Math.floor(seconds / 3600),
    Math.floor((seconds % 3600) / 60),
    seconds % 60,
  ]
    .map((n) => String(n).padStart(2, "0"))
    .join(" : ");

  function searchProducts(value: string) {
    setQuery(value);
    setMobileSearch(value);
    document.getElementById("deals")?.scrollIntoView({ behavior: "smooth" });
  }

  function addToCart(id: number) {
    setCart((current) => [...current, id]);
    const product = products.find((p) => p.id === id);
    setToast(`${product?.name ?? "Item"} added to cart`);
  }

  function toggleWishlist(id: number) {
    const alreadySaved = wishlist.includes(id);
    setWishlist((current) =>
      alreadySaved ? current.filter((item) => item !== id) : [...current, id]
    );
    setToast(alreadySaved ? "Removed from wishlist" : "Added to wishlist");
  }

  const heroSlides = [
    {
      eyebrow: "BIG SAVING DAYS  |  FESTIVE EDITION",
      title: <>Upgrade Your<br />Everyday Life</>,
      description: "Top brands  |  Best prices  |  Fast delivery",
      discount: "70%",
    },
    {
      eyebrow: "THE TECH REFRESH  |  LIMITED OFFERS",
      title: <>Big Tech.<br />Better Prices.</>,
      description: "Smartphones  |  Laptops  |  Accessories",
      discount: "60%",
    },
    {
      eyebrow: "STYLE THAT SPEAKS  |  NEW COLLECTION",
      title: <>Find Your<br />Everyday Style.</>,
      description: "Fresh looks  |  New arrivals  |  Great value",
      discount: "50%",
    },
    {
      eyebrow: "MAKE HOME YOUR HAPPY PLACE",
      title: <>Love Your<br />Living Space.</>,
      description: "Home essentials  |  Beautiful finds",
      discount: "60%",
    },
    {
      eyebrow: "THE DEALS YOU HAVE BEEN WAITING FOR",
      title: <>More Choice.<br />More Savings.</>,
      description: "Discover something special every day",
      discount: "70%",
    },
  ];

  const currentSlide = heroSlides[slide];

  return (
    <main className="min-h-screen overflow-hidden bg-[#F6F7FB] text-[#111827]">
      {/* HEADER */}
      <header className="sticky top-0 z-50 shadow-lg shadow-[#071426]/20">
        <div className="bg-[#071426] text-white">
          <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-4 px-4 lg:px-8">
            <button
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="rounded-lg p-2 transition hover:bg-white/10 lg:hidden"
            >
              <Menu size={23} />
            </button>

            <a href="#" className="group flex shrink-0 items-center gap-2">
              <span className="rounded-xl bg-[#FFD329] p-2 text-[#071426] transition duration-300 group-hover:-rotate-6">
                <ShoppingCart size={24} strokeWidth={2.5} />
              </span>
              <span className="text-[22px] font-extrabold tracking-tight">
                Shop<span className="text-[#FFD329]">Kart</span>
              </span>
            </a>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                searchProducts(query);
              }}
              className="mx-auto hidden w-full max-w-2xl items-center md:flex"
            >
              <div className="flex w-full overflow-hidden rounded-xl ring-2 ring-transparent transition focus-within:ring-[#FFD329]/70">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search for products, brands and more..."
                  className="min-w-0 flex-1 bg-white px-5 py-3 text-sm text-gray-900 outline-none placeholder:text-gray-400"
                />
                <button
                  aria-label="Search products"
                  className="bg-[#FFD329] px-5 text-[#071426] transition hover:bg-[#ffdf6b]"
                >
                  <Search size={21} />
                </button>
              </div>
            </form>

            <div className="ml-auto flex items-center gap-4 text-[13px] font-medium lg:gap-7">
              <div className="hidden items-center gap-2 lg:flex">
                <Truck size={20} />
                <span className="leading-tight">
                  Deliver to
                  <br />
                  <b>Kolkata 700001</b>
                </span>
              </div>

              <button
                onClick={() => setToast("Connect your account page here")}
                className="hidden items-center gap-2 transition hover:text-[#FFD329] sm:flex"
              >
                <UserRound size={21} />
                <span className="leading-tight text-left">
                  Hello, Sign In
                  <br />
                  <b>Account</b>
                </span>
              </button>

              <button
                onClick={() => setToast(`You have ${cart.length} item(s) in your cart`)}
                className="flex items-center gap-2 transition hover:text-[#FFD329]"
                aria-label="View cart"
              >
                <span className="relative">
                  <ShoppingCart size={24} />
                  <span className="absolute -right-2 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#FF1744] px-1 text-[10px] font-bold text-white">
                    {cart.length}
                  </span>
                </span>
                <span className="hidden font-semibold sm:inline">Cart</span>
              </button>
            </div>
          </div>

          {/* MOBILE SEARCH */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              searchProducts(mobileSearch);
            }}
            className="flex px-4 pb-3 md:hidden"
          >
            <input
              value={mobileSearch}
              onChange={(e) => setMobileSearch(e.target.value)}
              placeholder="Search products and brands..."
              className="min-w-0 flex-1 rounded-l-xl bg-white px-4 py-2.5 text-sm text-gray-900 outline-none"
            />
            <button className="rounded-r-xl bg-[#FFD329] px-4 text-[#071426]">
              <Search size={19} />
            </button>
          </form>
        </div>

        {/* DESKTOP NAV */}
        <nav className="hidden bg-[#172746] text-white/90 lg:block">
          <div className="mx-auto flex h-11 max-w-[1440px] items-center gap-7 px-8 text-[13px] font-medium">
            <button
              onClick={() => setCategoriesOpen(true)}
              aria-expanded={categoriesOpen}
              aria-controls="category-drawer"
              className="flex shrink-0 items-center gap-2 font-semibold text-white hover:text-[#FFD329]"
            >
              <Menu size={17} /> All Categories <ChevronDown size={13} />
            </button>

            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="navlink shrink-0 transition hover:text-[#FFD329]"
              >
                {label}
              </a>
            ))}

            <a
              href="#deals"
              className="ml-auto flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#713BFF] via-[#C93CFF] to-[#FF1744] px-5 py-1.5 text-[12px] font-bold text-white shadow-lg transition hover:scale-105"
            >
              Special Offers <Flame size={14} className="text-[#FFD329]" />
            </a>
          </div>
        </nav>
      </header>

      {/* CATEGORY DRAWER */}
      <div
        className={`fixed inset-0 z-[90] bg-[#071426]/65 backdrop-blur-[3px] transition-opacity duration-300 ${
          categoriesOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setCategoriesOpen(false)}
        aria-hidden="true"
      />

      <aside
        id="category-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="All categories"
        className={`fixed left-0 top-0 z-[100] flex h-dvh w-[min(390px,92vw)] flex-col overflow-hidden bg-white text-[#172033] shadow-[18px_0_60px_rgba(7,20,38,0.28)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
          categoriesOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="relative overflow-hidden bg-[#071426] px-6 pb-6 pt-5 text-white">
          <div className="absolute -right-12 -top-16 h-40 w-40 rounded-full bg-[#713BFF]/30 blur-2xl" />
          <div className="absolute -bottom-20 left-20 h-36 w-36 rounded-full bg-[#FFD329]/20 blur-3xl" />
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-[#FFD329] p-2 text-[#071426] shadow-lg shadow-[#FFD329]/20">
                <Menu size={20} strokeWidth={2.5} />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
                  Explore
                </p>
                <h2 className="text-xl font-extrabold tracking-tight">All Categories</h2>
              </div>
            </div>
            <button
              onClick={() => setCategoriesOpen(false)}
              aria-label="Close categories"
              className="rounded-full border border-white/15 p-2 text-white/80 transition hover:rotate-90 hover:bg-white/10 hover:text-white"
            >
              <X size={19} />
            </button>
          </div>
          <p className="relative mt-5 max-w-[275px] text-sm leading-relaxed text-white/70">
            Find everything you need, curated for your everyday life.
          </p>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Product categories">
          <p className="px-3 pb-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-gray-400">
            Shop by category
          </p>
          <div className="space-y-1">
            {categories.map((category, index) => {
              const Icon = category.icon ?? ShoppingBasket;
              return (
                <button
                  key={category.name}
                  onClick={() => {
                    setCategoriesOpen(false);
                    document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="category-drawer-item group flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition hover:bg-[#F6F7FB]"
                  style={{ animationDelay: `${index * 35}ms` }}
                >
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition duration-300 group-hover:scale-110 group-hover:shadow-md"
                    style={{ backgroundColor: category.color }}
                  >
                    {category.image ? (
                      <Image
                        src={asset(category.image)}
                        alt=""
                        width={42}
                        height={42}
                        className="h-9 w-9 object-contain"
                      />
                    ) : (
                      <Icon size={20} className="text-[#713BFF]" />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold text-[#172033]">{category.name}</span>
                    <span className="mt-0.5 block text-[11px] text-gray-400">Explore collection</span>
                  </span>
                  <ChevronRight size={17} className="text-gray-300 transition group-hover:translate-x-1 group-hover:text-[#713BFF]" />
                </button>
              );
            })}
          </div>

          {/* <div className="mt-5 rounded-2xl bg-gradient-to-r from-[#713BFF] to-[#FF1744] p-4 text-white shadow-lg shadow-[#713BFF]/15">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold text-white/75">LIMITED TIME</p>
                <p className="mt-1 text-sm font-extrabold">Deals you will love</p>
              </div>
              <Flame size={27} className="text-[#FFD329]" fill="currentColor" />
            </div>
            <button
              onClick={() => {
                setCategoriesOpen(false);
                document.getElementById("deals")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[11px] font-extrabold text-[#713BFF] transition hover:bg-[#FFD329] hover:text-[#071426]"
            >
              View deals <ArrowRight size={13} />
            </button>
          </div> */}
        </nav>
      </aside>

      {/* MOBILE DRAWER */}
      <div
        className={`fixed inset-0 z-[60] bg-[#071426]/60 backdrop-blur-sm transition-opacity duration-300 ${
          drawerOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`fixed left-0 top-0 z-[70] flex h-full w-[285px] flex-col bg-[#071426] text-white shadow-2xl transition-transform duration-300 ${
          drawerOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between border-b border-white/10 p-5">
          <span className="text-xl font-extrabold">
            Shop<span className="text-[#FFD329]">Kart</span>
          </span>
          <button onClick={() => setDrawerOpen(false)} aria-label="Close menu">
            <X size={23} />
          </button>
        </div>
        <nav className="flex flex-col gap-1 overflow-y-auto p-4">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setDrawerOpen(false)}
              className="rounded-xl px-4 py-3 text-sm transition hover:bg-white/10 hover:text-[#FFD329]"
            >
              {label}
            </a>
          ))}
          <a
            href="#deals"
            onClick={() => setDrawerOpen(false)}
            className="mt-3 rounded-full bg-gradient-to-r from-[#713BFF] to-[#FF1744] px-4 py-3 text-center text-sm font-bold"
          >
            Special Offers
          </a>
        </nav>
      </aside>

      {/* HERO */}
      <section className="hero-gradient relative overflow-hidden">
        <div className="glow pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-white/30 blur-3xl" />
        <div className="float-b pointer-events-none absolute right-[28%] top-16 h-24 w-24 rounded-full bg-[#713BFF]/30 blur-xl" />
        <div className="float-c pointer-events-none absolute bottom-20 left-[42%] h-10 w-10 rounded-full bg-white/50" />
        <div className="pointer-events-none absolute -bottom-16 left-1/3 h-56 w-56 rounded-full bg-[#FF1744]/10 blur-3xl" />

        <button
          aria-label="Previous banner"
          onClick={() => setSlide((slide + heroSlides.length - 1) % heroSlides.length)}
          className="absolute left-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 shadow-lg transition hover:scale-110 md:flex"
        >
          <ChevronLeft size={21} />
        </button>
        <button
          aria-label="Next banner"
          onClick={() => setSlide((slide + 1) % heroSlides.length)}
          className="absolute right-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 shadow-lg transition hover:scale-110 md:flex"
        >
          <ChevronRight size={21} />
        </button>

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 pb-8 pt-10 lg:px-12 lg:pt-14">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div key={slide} className="hero-copy text-center lg:text-left">
              <p className="text-[12px] font-extrabold tracking-[0.18em] text-[#071426]/75 sm:text-sm">
                {currentSlide.eyebrow}
              </p>

              <h1 className="mt-4 text-[43px] font-black leading-[1.04] tracking-tight text-[#071426] sm:text-6xl xl:text-[76px]">
                {currentSlide.title}
              </h1>

              <p className="mt-4 text-base font-medium text-[#071426]/70 sm:text-lg">
                {currentSlide.description}
              </p>

              <a
                href="#deals"
                className="btn-cta mt-7 inline-flex items-center gap-2 rounded-full bg-[#FFD329] px-8 py-3.5 text-[15px] font-extrabold text-[#071426] shadow-lg shadow-[#FFD329]/50"
              >
                Shop Now <ArrowRight size={18} strokeWidth={2.8} />
              </a>

              <div className="mt-7 flex flex-wrap justify-center gap-x-4 gap-y-2 text-[11px] font-semibold text-[#071426]/75 sm:text-xs lg:justify-start">
                <span className="flex items-center gap-1.5"><ShieldCheck size={15} /> Secure checkout</span>
                <span className="flex items-center gap-1.5"><Truck size={15} /> Fast delivery</span>
                <span className="flex items-center gap-1.5"><RotateCcw size={15} /> Easy returns</span>
              </div>
            </div>

            {/* PRODUCT COMPOSITION */}
            <div className="relative h-[300px] select-none sm:h-[420px] lg:h-[500px]">
              <div className="spin-slow absolute right-[12%] top-[7%] hidden h-64 w-64 rounded-full border-[10px] border-[#FFD329]/70 sm:block" />
              <Image
                src={asset("landing.png")}
                alt="Featured electronics, fashion and lifestyle products"
                width={1365}
                height={768}
                priority
                className="float-b absolute bottom-0 left-1/2 z-10 h-auto w-[112%] max-w-none -translate-x-1/2 drop-shadow-2xl sm:w-[108%] lg:w-[116%]"
              />

              <div className="float-c absolute -top-2 right-[30%] z-30 flex h-24 w-24 rotate-[8deg] flex-col items-center justify-center rounded-full border-4 border-white/70 bg-[#FFD329] text-[#071426] shadow-xl shadow-[#FFD329]/40 sm:right-[34%] sm:h-28 sm:w-28">
                <span className="text-[10px] font-extrabold tracking-widest">UP TO</span>
                <span className="text-[27px] font-black leading-none">{currentSlide.discount}</span>
                <span className="text-[10px] font-extrabold tracking-widest">OFF</span>
              </div>
            </div>
          </div>

          <div className="mt-7 flex justify-center gap-2">
            {heroSlides.map((item, i) => (
              <button
                key={item.eyebrow}
                aria-label={`Banner ${i + 1}`}
                onClick={() => setSlide(i)}
                className={`h-2.5 rounded-full transition-all ${
                  slide === i ? "w-7 bg-white shadow" : "w-2.5 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-b border-gray-100 bg-white py-5">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-5 px-4 md:grid-cols-4 lg:px-8">
          {[
            { icon: Truck, title: "Free Delivery", text: "On orders above ₹499" },
            { icon: ShieldCheck, title: "Secure Payment", text: "Secure checkout" },
            { icon: RotateCcw, title: "Easy Returns", text: "Hassle-free returns" },
            { icon: PackageCheck, title: "Genuine Products", text: "Shop with confidence" },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-3">
              <Icon size={27} className="shrink-0 text-[#071426]" strokeWidth={1.8} />
              <div>
                <b className="block text-[13px] text-[#071426]">{title}</b>
                <small className="text-[11px] text-gray-500">{text}</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section id="categories" className="bg-white py-9">
        <div className="mx-auto max-w-[1440px] px-4 lg:px-8">
          <div className="no-scrollbar flex snap-x gap-5 overflow-x-auto pb-2 lg:gap-7">
            {categories.map((category, i) => {
              const Icon = category.icon ?? ShoppingBasket;
              return (
                <a
                  key={category.name}
                  href="#deals"
                  className="cat-item flex shrink-0 snap-start flex-col items-center gap-2"
                  style={{ animationDelay: `${i * 45}ms` }}
                >
                  <span
                    className="cat-img flex h-16 w-16 items-center justify-center overflow-hidden rounded-full ring-1 ring-black/5 lg:h-[74px] lg:w-[74px]"
                    style={{ background: category.color }}
                  >
                    {category.image ? (
                      <Image
                        src={asset(category.image)}
                        alt={category.name}
                        width={96}
                        height={96}
                        className="h-11 w-11 object-contain lg:h-12 lg:w-12"
                      />
                    ) : (
                      <Icon size={30} strokeWidth={1.7} className="text-[#713BFF]" />
                    )}
                  </span>
                  <span className="whitespace-nowrap text-[12px] font-semibold transition hover:text-[#713BFF] lg:text-[12.5px]">
                    {category.name}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROMOTIONAL CARDS */}
      <section id="promos" className="mx-auto max-w-[1440px] px-4 py-9 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              title: <>Best Deals on<br />Smartphones</>,
              subtitle: <>Latest 5G Smartphones<br />from Top Brands</>,
              image: "phone.png",
              bg: "linear-gradient(120deg,#86D0FF,#5EA8FF 60%,#8FB8FF)",
              button: "bg-[#071426]",
              text: "text-white",
            },
            {
              title: <>Fashion Fiesta<br /><span className="text-[#FF1744]">Min. 50% Off</span></>,
              subtitle: <>Trendy Styles for<br />Every Occasion</>,
              image: "couple.png",
              bg: "linear-gradient(120deg,#FFB7DD,#FF8FC7 60%,#FF9FB0)",
              button: "bg-[#FF1744]",
              text: "text-white",
            },
            {
              title: <>Home Essentials<br />Up to 60% Off</>,
              subtitle: <>Make Your Home<br />More Beautiful</>,
              image: "sofa.png",
              bg: "linear-gradient(120deg,#A0E7CF,#7FD9BC 60%,#9BE3D0)",
              button: "bg-[#071426]",
              text: "text-white",
            },
            {
              title: <>Beauty & Care<br />Up to 50% Off</>,
              subtitle: <>Skincare, Makeup<br />and More</>,
              image: "perfume.png",
              bg: "linear-gradient(120deg,#FFD0E4,#FF9EC6 55%,#FF87B2)",
              button: "bg-[#FF1744]",
              text: "text-white",
            },
          ].map((promo, i) => (
            <div
              key={i}
              className="promo-card relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-3xl p-6"
              style={{ background: promo.bg }}
            >
              <div className="relative z-10">
                <h3 className="text-[21px] font-extrabold leading-tight text-[#071426]">
                  {promo.title}
                </h3>
                <p className="mt-2 text-[13px] font-medium text-[#071426]/70">
                  {promo.subtitle}
                </p>
                <a
                  href="#deals"
                  className={`btn-cta mt-4 inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[12px] font-bold ${promo.button} ${promo.text}`}
                >
                  Shop Now <ArrowRight size={14} />
                </a>
              </div>
              <Image
                src={asset(promo.image)}
                alt="Shop promotional collection"
                width={320}
                height={320}
                className="absolute -bottom-5 -right-5 h-40 w-40 object-contain drop-shadow-xl sm:h-44 sm:w-44"
              />
            </div>
          ))}
        </div>
      </section>

      {/* TODAY'S DEALS */}
      <section id="deals" className="mx-auto max-w-[1440px] px-4 pb-4 lg:px-8">
        <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm lg:p-7">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <Flame size={25} className="text-[#FF1744]" fill="#FF1744" />
            <h2 className="text-2xl font-extrabold tracking-tight">
              {query ? "Search Results" : "Today's Deals"}
            </h2>

            {!query && (
              <span className="flex items-center gap-2 rounded-full bg-[#FF1744]/10 px-3 py-1.5 text-[12px] font-bold text-[#FF1744]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF1744]" />
                Ends in <span className="font-mono tabular-nums">{time}</span>
              </span>
            )}

            {query && (
              <button
                onClick={() => {
                  setQuery("");
                  setMobileSearch("");
                }}
                className="text-sm font-semibold text-[#713BFF] hover:underline"
              >
                Clear search
              </button>
            )}

            <a
              href="#categories"
              className="ml-auto flex items-center gap-1 text-[13px] font-bold text-[#071426] transition hover:text-[#713BFF]"
            >
              View Categories <ArrowRight size={15} />
            </a>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl bg-gray-50 py-12 text-center">
              <Search className="mx-auto mb-3 text-gray-400" size={32} />
              <p className="font-semibold">No products found</p>
              <p className="mt-1 text-sm text-gray-500">
                Try searching with a different product name.
              </p>
            </div>
          ) : (
            <div className="relative">
              <div className="no-scrollbar flex snap-x gap-4 overflow-x-auto pb-2">
                {filteredProducts.map((product) => {
                  const isSaved = wishlist.includes(product.id);
                  const inCart = cart.includes(product.id);

                  return (
                    <article
                      key={product.id}
                      className="deal-card w-[228px] shrink-0 snap-start rounded-2xl border border-gray-100 bg-white p-3.5 transition hover:border-[#FFD329]/70 sm:w-[240px]"
                    >
                      <div className="relative flex h-[150px] items-center justify-center overflow-hidden rounded-xl bg-[#F8F9FC]">
                        <Image
                          src={asset(product.image)}
                          alt={product.name}
                          width={256}
                          height={256}
                          className="pimg max-h-[128px] max-w-[88%] object-contain"
                        />
                        <span className="absolute left-2 top-2 rounded-md bg-[#FF1744] px-2 py-[3px] text-[10px] font-extrabold text-white">
                          {product.off}
                        </span>
                        <button
                          onClick={() => toggleWishlist(product.id)}
                          aria-label={isSaved ? "Remove from wishlist" : "Add to wishlist"}
                          className={`heart-btn absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow transition hover:scale-110 ${
                            isSaved ? "text-[#FF1744]" : "text-gray-500"
                          }`}
                        >
                          <Heart size={16} fill={isSaved ? "currentColor" : "none"} />
                        </button>
                      </div>

                      <h3 className="mt-3 truncate text-[13px] font-bold text-gray-900">
                        {product.name}
                      </h3>

                      <div className="mt-1 flex items-center gap-1.5">
                        <span className="flex items-center gap-0.5 text-[11px] text-amber-500">
                          {Array.from({ length: 5 }, (_, i) => (
                            <Star
                              key={i}
                              size={12}
                              fill={i < Math.round(product.rating) ? "currentColor" : "#E5E7EB"}
                              stroke="none"
                            />
                          ))}
                        </span>
                        <span className="text-[11px] font-medium text-gray-500">
                          ({product.reviews})
                        </span>
                      </div>

                      <div className="mt-1.5 flex items-baseline gap-2">
                        <span className="text-[17px] font-extrabold text-gray-900">
                          {money(product.price)}
                        </span>
                        <span className="text-[11px] text-gray-400 line-through">
                          {money(product.mrp)}
                        </span>
                      </div>

                      <button
                        onClick={() => addToCart(product.id)}
                        className={`add-btn mt-3 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-[12px] font-extrabold transition active:scale-[.97] ${
                          inCart
                            ? "bg-green-600 text-white"
                            : "bg-[#FFD329] text-[#071426] hover:bg-[#FFDF6B]"
                        }`}
                      >
                        {inCart ? <><Check size={15} /> Add Another</> : <><ShoppingCart size={15} /> Add to Cart</>}
                      </button>
                    </article>
                  );
                })}
              </div>

              <button
                onClick={() => {
                  const next = Math.min(dealStart + 2, Math.max(filteredProducts.length - 1, 0));
                  setDealStart(next);
                  document.getElementById("deal-products")?.scrollBy({ left: 480, behavior: "smooth" });
                }}
                aria-label="Next products"
                className="absolute -right-3 top-[38%] hidden h-10 w-10 items-center justify-center rounded-full border border-gray-100 bg-white shadow-xl transition hover:scale-110 md:flex"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* BOTTOM BANNERS */}
      <section id="banners" className="mx-auto max-w-[1440px] px-4 py-9 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              title: "Electronics",
              offer: "Up to 60% Off",
              subtitle: <>Laptops, Cameras,<br />Accessories & More</>,
              image: "gadgets.png",
              bg: "linear-gradient(130deg,#86D0FF,#6FA8FF 55%,#A78BFA)",
              overlay: "from-[#3D6FD8]/90",
            },
            {
              title: "Fashion",
              offer: "Up to 70% Off",
              subtitle: <>Men, Women & Kids<br />Latest Trends</>,
              image: "fashionlay.png",
              bg: "linear-gradient(130deg,#FFB7DD,#FF9EC6 55%,#F472B6)",
              overlay: "from-[#D63384]/90",
            },
            {
              title: "Home & Furniture",
              offer: "Up to 60% Off",
              subtitle: <>Sofas, Beds, Decor<br />and More</>,
              image: "living.png",
              bg: "linear-gradient(130deg,#A0E7CF,#7FD9BC 55%,#6EE7B7)",
              overlay: "from-[#0F766E]/90",
            },
          ].map((banner) => (
            <div
              key={banner.title}
              className="banner-card relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-3xl p-7"
              style={{ background: banner.bg }}
            >
              <Image
                src={asset(banner.image)}
                alt={banner.title}
                fill
                className="absolute inset-0 h-full w-full object-cover opacity-90"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${banner.overlay} via-black/10 to-transparent`} />
              <div className="relative z-10 text-white">
                <h3 className="text-[26px] font-extrabold leading-tight drop-shadow">
                  {banner.title}
                </h3>
                <p className="text-lg font-extrabold text-[#FFD329]">{banner.offer}</p>
                <p className="mt-1 text-[13px] font-medium text-white/90">{banner.subtitle}</p>
                <a
                  href="#deals"
                  className="btn-cta mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#071426] px-5 py-2 text-[12px] font-bold text-white"
                >
                  Shop Now <ArrowRight size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-6 bg-[#071426] text-white/70">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-8 px-4 py-12 text-[13px] md:grid-cols-4 lg:px-8">
          <div>
            <span className="text-xl font-extrabold text-white">
              Shop<span className="text-[#FFD329]">Kart</span>
            </span>
            <p className="mt-3 leading-relaxed">
              Your everyday online marketplace. Discover top brands, great prices
              and exciting finds in one place.
            </p>
          </div>

          {[
            { title: "Shop", items: [["Today's Deals", "#deals"], ["Fashion", "#promos"], ["Electronics", "#banners"], ["Home & Furniture", "#promos"]] },
            { title: "Help", items: [["Track Order", "#"], ["Returns", "#"], ["Payments", "#"], ["Support", "#"]] },
            { title: "About", items: [["About Us", "#"], ["Careers", "#"], ["Terms", "#"], ["Privacy", "#"]] },
          ].map((column) => (
            <div key={column.title}>
              <h4 className="mb-3 font-bold text-white">{column.title}</h4>
              <ul className="space-y-2">
                {column.items.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="transition hover:text-[#FFD329]">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 py-5 text-center text-[11px] text-white/40">
          © 2026 ShopKart. Demo storefront — prices are illustrative sample data,
          not live offers.
        </div>
      </footer>

      {/* TOAST NOTIFICATION */}
      <div
        role="status"
        aria-live="polite"
        className={`toast fixed bottom-6 left-1/2 z-[80] max-w-[90vw] -translate-x-1/2 rounded-full bg-[#071426] px-6 py-3 text-center text-sm font-semibold text-white shadow-2xl transition-all duration-300 ${
          toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        {toast}
      </div>

    </main>
  );
}
