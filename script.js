const products = [
  {
    name: "Classic Heavyweight Cotton Round-Neck Tee",
    price: "230-550$",
    category: "classic-tees",
    image: "./assets/product-blue.jpg",
    alt: "Blue plaid shirt",
  },
  {
    name: "Classic Heavyweight Cotton Round-Neck Tee",
    price: "230-550$",
    category: "classic-tees",
    image: "./assets/product-green.jpg",
    alt: "Green plaid shirt",
  },
  {
    name: "Classic Heavyweight Cotton Round-Neck Tee",
    price: "230-550$",
    category: "classic-tees",
    image: "./assets/product-red.jpg",
    alt: "Red plaid shirt",
  },
  {
    name: "Classic Heavyweight Cotton Round-Neck Tee",
    price: "230-550$",
    category: "classic-tees",
    image: "./assets/product-brown.jpg",
    alt: "Brown plaid shirt",
  },
  {
    name: "Classic Heavyweight Cotton Round-Neck Tee",
    price: "230-550$",
    category: "classic-tees",
    image: "./assets/product-blackwhite.jpg",
    alt: "Black and white plaid shirt",
  },
  {
    name: "Classic Heavyweight Cotton Round-Neck Tee",
    price: "230-550$",
    category: "classic-tees",
    image: "./assets/product-blue.jpg",
    alt: "Blue checked shirt",
  },
  {
    name: "Oversized Streetwear Flannel",
    price: "250-580$",
    category: "oversized-streetwear",
    image: "./assets/product-red.jpg",
    alt: "Oversized red plaid shirt",
  },
  {
    name: "Oversized Streetwear Flannel",
    price: "250-580$",
    category: "oversized-streetwear",
    image: "./assets/product-brown.jpg",
    alt: "Oversized brown plaid shirt",
  },
  {
    name: "Oversized Streetwear Flannel",
    price: "250-580$",
    category: "oversized-streetwear",
    image: "./assets/product-blue.jpg",
    alt: "Oversized blue plaid shirt",
  },
  {
    name: "Polo Shirt Collection",
    price: "210-420$",
    category: "polo-shirts",
    image: "./assets/product-green.jpg",
    alt: "Green polo shirt",
  },
  {
    name: "Polo Shirt Collection",
    price: "210-420$",
    category: "polo-shirts",
    image: "./assets/product-blackwhite.jpg",
    alt: "Checked polo shirt",
  },
  {
    name: "Blank Cotton T-shirt",
    price: "180-320$",
    category: "blank-t-shirts",
    image: "./assets/product-blue.jpg",
    alt: "Blank blue shirt",
  },
  {
    name: "Blank Cotton T-shirt",
    price: "180-320$",
    category: "blank-t-shirts",
    image: "./assets/product-red.jpg",
    alt: "Blank red shirt",
  },
  {
    name: "Track Suit Set",
    price: "300-680$",
    category: "track-suit",
    image: "./assets/product-green.jpg",
    alt: "Track suit top",
  },
  {
    name: "Track Suit Set",
    price: "300-680$",
    category: "track-suit",
    image: "./assets/product-blackwhite.jpg",
    alt: "Track suit set",
  },
];

const bestSellingProducts = [
  products[0],
  products[1],
  products[2],
  products[3],
  products[4],
  products[5],
];

const navRoot = document.querySelector(".site-header__inner");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".site-nav a");

if (navToggle && navRoot) {
  navToggle.addEventListener("click", () => {
    const isOpen = navRoot.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navRoot.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const buildProductCard = (product, extraClass = "") => {
  const article = document.createElement("article");
  article.className = `product-card ${extraClass}`.trim();
  article.dataset.category = product.category;
  article.innerHTML = `
    <div class="product-card__media">
      <span class="product-card__badge">${product.price}</span>
      <img src="${product.image}" alt="${product.alt}" width="1024" height="1245" />
    </div>
    <div class="product-card__body">
      <h3 class="product-card__title">${product.name}</h3>
      <p class="product-card__price">${product.category.replaceAll("-", " ")}</p>
    </div>
  `;
  return article;
};

const collectionGrid = document.querySelector("[data-products-grid]");
const collectionTabs = document.querySelectorAll("[data-tab]");

if (collectionGrid && collectionTabs.length) {
  const renderCollection = (category) => {
    collectionGrid.innerHTML = "";
    products
      .filter((product) => product.category === category)
      .forEach((product) => collectionGrid.appendChild(buildProductCard(product)));
  };

  collectionTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      collectionTabs.forEach((item) => {
        item.classList.remove("is-active");
        item.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      renderCollection(tab.dataset.tab);
    });
  });

  renderCollection("classic-tees");
}

const carouselTrack = document.querySelector("[data-carousel-track]");
const carouselDots = document.querySelector("[data-carousel-dots]");
const carouselPrev = document.querySelector("[data-carousel-prev]");
const carouselNext = document.querySelector("[data-carousel-next]");

if (carouselTrack && carouselDots && carouselPrev && carouselNext) {
  bestSellingProducts.forEach((product) => {
    const item = buildProductCard(product, "carousel__item");
    carouselTrack.appendChild(item);
  });

  const getVisibleCount = () => {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  };

  let currentPage = 0;

  const buildDots = () => {
    carouselDots.innerHTML = "";
    const pageCount = Math.max(1, Math.ceil(bestSellingProducts.length / getVisibleCount()));
    for (let i = 0; i < pageCount; i += 1) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `carousel__dot ${i === currentPage ? "is-active" : ""}`.trim();
      dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
      dot.addEventListener("click", () => {
        currentPage = i;
        updateCarousel();
      });
      carouselDots.appendChild(dot);
    }
  };

  const updateCarousel = () => {
    const firstCard = carouselTrack.querySelector(".carousel__item");
    if (!firstCard) return;

    const visible = getVisibleCount();
    const pageCount = Math.max(1, Math.ceil(bestSellingProducts.length / visible));
    currentPage = Math.min(currentPage, pageCount - 1);

    const gap = parseFloat(getComputedStyle(carouselTrack).gap) || 0;
    const cardWidth = firstCard.getBoundingClientRect().width;
    const offset = currentPage * (cardWidth + gap) * visible;
    carouselTrack.scrollTo({ left: offset, behavior: "smooth" });

    carouselDots.querySelectorAll(".carousel__dot").forEach((dot, index) => {
      dot.classList.toggle("is-active", index === currentPage);
    });
  };

  carouselPrev.addEventListener("click", () => {
    currentPage = Math.max(0, currentPage - 1);
    updateCarousel();
  });

  carouselNext.addEventListener("click", () => {
    const pageCount = Math.max(1, Math.ceil(bestSellingProducts.length / getVisibleCount()));
    currentPage = Math.min(pageCount - 1, currentPage + 1);
    updateCarousel();
  });

  let resizeTimer;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      buildDots();
      updateCarousel();
    }, 100);
  });

  buildDots();
  updateCarousel();
}

const accordion = document.querySelector("[data-accordion]");

if (accordion) {
  const items = Array.from(accordion.querySelectorAll(".faq-item"));

  const closeItem = (item) => {
    const trigger = item.querySelector(".faq-item__trigger");
    const panel = item.querySelector(".faq-item__panel");
    item.classList.remove("is-open");
    trigger?.setAttribute("aria-expanded", "false");
    if (panel) panel.style.maxHeight = "0px";
  };

  const openItem = (item) => {
    const trigger = item.querySelector(".faq-item__trigger");
    const panel = item.querySelector(".faq-item__panel");
    item.classList.add("is-open");
    trigger?.setAttribute("aria-expanded", "true");
    if (panel) panel.style.maxHeight = `${panel.scrollHeight}px`;
  };

  items.forEach((item, index) => {
    const trigger = item.querySelector(".faq-item__trigger");
    const panel = item.querySelector(".faq-item__panel");

    if (panel) {
      panel.style.maxHeight = index === 0 ? `${panel.scrollHeight}px` : "0px";
    }
    if (index === 0) item.classList.add("is-open");

    trigger?.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      items.forEach((entry) => closeItem(entry));
      if (!isOpen) openItem(item);
    });
  });
}

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -30px 0px",
    }
  );

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index % 6, 5) * 40}ms`;
    observer.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
