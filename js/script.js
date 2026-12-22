/* =========================================================
   1. TOUR PACKAGES DATA ARRAY (Lab Task 1 & 2)
   ========================================================= */
const toursData = [
  {
    id: 1,
    name: "Rajasthan Heritage Tour",
    duration: "6 Days",
    category: "Grand Tour",
    description:
      "Explore Jaipur, Jodhpur and Udaipur in a luxury AC coach with guided fort visits.",
    priceWithoutFood: "₹14,999",
    priceWithFood: "₹18,999",
    image: "images/rajasthan.jpg",
    fallback: "https://unsplash.com",
  },
  {
    id: 2,
    name: "Kerala Backwaters Tour",
    duration: "5 Days",
    category: "Classic Circuit",
    description:
      "Houseboats, Munnar tea hills and serene Alleppey backwaters with safe pickup & drop.",
    priceWithoutFood: "₹13,499",
    priceWithFood: "₹16,999",
    image: "images/kerala.jpg",
    fallback: "https://unsplash.com",
  },
  {
    id: 3,
    name: "Himachal Mountain Escape",
    duration: "4 Days",
    category: "Short Escape",
    description:
      "Scenic valleys, Solang snow points and mountain views in Manali.",
    priceWithoutFood: "₹9,999",
    priceWithFood: "₹12,499",
    image: "images/himachal.jpg",
    fallback: "https://unsplash.com",
  },
  {
    id: 4,
    name: "Goa Beach Tour",
    duration: "3 Days",
    category: "Short Escape",
    description:
      "Sun-kissed beaches, Portuguese forts and vibrant coastal evenings.",
    priceWithoutFood: "₹7,499",
    priceWithFood: "₹9,499",
    image: "images/goa.jpg",
    fallback: "https://unsplash.com",
  },
  {
    id: 5,
    name: "Golden Triangle Tour",
    duration: "5 Days",
    category: "Classic Circuit",
    description:
      "Classic cultural circuit covering Delhi, Agra's Taj Mahal and Jaipur.",
    priceWithoutFood: "₹11,999",
    priceWithFood: "₹14,999",
    image: "images/golden-triangle.jpg",
    fallback: "https://unsplash.com",
  },
  {
    id: 6,
    name: "Northeast Explorer",
    duration: "7 Days",
    category: "Grand Tour",
    description:
      "Cultural journey through Assam's Kaziranga and Meghalaya's living root bridges.",
    priceWithoutFood: "₹18,999",
    priceWithFood: "₹23,499",
    image: "images/northeast.jpg",
    fallback: "https://unsplash.com",
  },
];

let cartCount = 0;

document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     2. TIME-BASED GREETING & FOOTER YEAR
     ========================================================= */
  const greetingEl = document.getElementById("heroGreeting");
  const currentHour = new Date().getHours();

  if (currentHour < 12) {
    greetingEl.textContent = "Good Morning, Explorer!";
  } else if (currentHour < 18) {
    greetingEl.textContent = "Good Afternoon, Wanderer!";
  } else {
    greetingEl.textContent = "Good Evening, Traveller!";
  }

  document.getElementById("currentYear").textContent = new Date().getFullYear();

  /* =========================================================
     3. RENDER TOUR CARDS FROM ARRAY USING LOOP + CATEGORY FILTER
     ========================================================= */
  const toursGrid = document.getElementById("toursGrid");
  const cartCounterEl = document.getElementById("cartCounter");
  const cartToastEl = document.getElementById("cartToastMessage");

  function renderTours(filterCategory = "All") {
    toursGrid.innerHTML = "";

    const filteredTours =
      filterCategory === "All"
        ? toursData
        : toursData.filter((tour) => tour.category === filterCategory);

    for (let i = 0; i < filteredTours.length; i++) {
      const tour = filteredTours[i];
      const article = document.createElement("article");
      article.className = "tour-card";

      article.innerHTML = `
        <img src="${tour.image}" alt="${tour.name}" onerror="this.src='${tour.fallback}'" />
        <div class="tour-card-body">
          <div class="tour-meta">
            <span><i class="fa-regular fa-clock" aria-hidden="true"></i> ${tour.duration}</span>
            <span>${tour.category}</span>
          </div>
          <h3>${tour.name}</h3>
          <p>${tour.description}</p>
          <div class="tour-price-box">
            <span class="price-main">${tour.priceWithFood} <small>(With Food)</small></span>
            <span class="price-sub">Without Food available at ${tour.priceWithoutFood}</span>
          </div>
          <button type="button" class="add-cart-btn" data-tour="${tour.name}">
            <i class="fa-solid fa-cart-plus" aria-hidden="true"></i> Add to Cart
          </button>
        </div>
      `;

      toursGrid.appendChild(article);
    }

    // Attach Add to Cart event listeners
    document.querySelectorAll(".add-cart-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const selectedTour = this.getAttribute("data-tour");
        addToCart(selectedTour);
      });
    });
  }

  function addToCart(tourName) {
    cartCount++;
    cartCounterEl.textContent = `Cart (${cartCount})`;
    cartToastEl.textContent = `Added "${tourName}" to your trip cart! (${cartCount} item${cartCount > 1 ? "s" : ""} selected)`;
  }

  // Category filter buttons
  document.querySelectorAll(".filter-btn").forEach((button) => {
    button.addEventListener("click", function () {
      document
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.remove("active"));
      this.classList.add("active");
      renderTours(this.getAttribute("data-filter"));
    });
  });

  renderTours("All");

  /* =========================================================
     4. DARK / LIGHT THEME TOGGLE (with localStorage)
     ========================================================= */
  const themeToggleBtn = document.getElementById("themeToggleBtn");

  if (localStorage.getItem("traveloTheme") === "dark") {
    document.body.classList.add("dark");
    themeToggleBtn.innerHTML =
      '<i class="fa-solid fa-sun" aria-hidden="true"></i> Light';
  }

  themeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("traveloTheme", isDark ? "dark" : "light");
    themeToggleBtn.innerHTML = isDark
      ? '<i class="fa-solid fa-sun" aria-hidden="true"></i> Light'
      : '<i class="fa-solid fa-moon" aria-hidden="true"></i> Dark';
  });

  /* =========================================================
     5. LAB TASK 2: BACKGROUND MUSIC TOGGLE BUTTON
     ========================================================= */
  const music = document.getElementById("backgroundMusic");
  const musicButton = document.getElementById("musicButton");

  musicButton.addEventListener("click", () => {
    if (music.paused) {
      music.play().catch(() => {
        alert(
          "Please add an audio file at audio/travel-theme.mp3 or use the audio player controls.",
        );
      });
      musicButton.innerHTML =
        '<i class="fa-solid fa-volume-xmark" aria-hidden="true"></i> Turn Music Off';
    } else {
      music.pause();
      musicButton.innerHTML =
        '<i class="fa-solid fa-music" aria-hidden="true"></i> Turn Music On';
    }
  });

  /* =========================================================
     6. LAB TASK 2: POPUP BOXES (prompt, confirm, alert)
     ========================================================= */
  // Prompt user for name & preferred destination
  document.getElementById("planTripPromptBtn").addEventListener("click", () => {
    const visitorName = prompt("Welcome to Travelo! What is your name?");
    if (!visitorName || visitorName.trim() === "") {
      alert("No name entered. Feel free to browse all 6 tour packages below!");
      return;
    }

    const destination = prompt(
      `Hi ${visitorName.trim()}! Which destination are you excited to visit (e.g., Goa, Manali, Kerala)?`,
    );
    const outputEl = document.getElementById("personalGreetingOutput");

    if (destination && destination.trim() !== "") {
      outputEl.textContent = `Namaste ${visitorName.trim()}! We have curated group bus departures ready for ${destination.trim()}.`;
    } else {
      outputEl.textContent = `Namaste ${visitorName.trim()}! Explore our With Food & Without Food bus tours below.`;
    }
  });

  // Confirm before clearing cart when clicking Cart badge
  document.getElementById("cartBadgeBtn").addEventListener("click", () => {
    if (cartCount === 0) {
      alert(
        "Your trip cart is currently empty. Select a tour package to add it!",
      );
      return;
    }
    const clearCart = confirm(
      `You have ${cartCount} tour(s) in your cart. Do you want to clear your selection?`,
    );
    if (clearCart) {
      cartCount = 0;
      cartCounterEl.textContent = "Cart (0)";
      cartToastEl.textContent = "Cart cleared.";
    }
  });

  // Confirm before opening external social links
  document.querySelectorAll(".external-confirm-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      const proceed = confirm(
        "You are leaving Travelo to visit our external social page. Continue?",
      );
      if (!proceed) {
        event.preventDefault();
      }
    });
  });

  /* =========================================================
     7. BACK TO TOP BUTTON (Appears after 300px scroll)
     ========================================================= */
  const backToTopBtn = document.getElementById("backToTopBtn");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* =========================================================
     8. ENQUIRY FORM VALIDATION
     ========================================================= */
  const enquiryForm = document.getElementById("enquiryForm");

  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameVal = document.getElementById("fullName").value.trim();
    const emailVal = document.getElementById("email").value.trim();
    const phoneVal = document.getElementById("phone").value.trim();
    const tourVal = document.getElementById("tourSelect").value;
    const foodVal = document.getElementById("foodPref").value;
    const messageVal = document.getElementById("message").value.trim();

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const phoneError = document.getElementById("phoneError");
    const messageError = document.getElementById("messageError");
    const successMsg = document.getElementById("formSuccessMsg");

    // Reset previous messages
    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    messageError.textContent = "";
    successMsg.textContent = "";

    let isValid = true;

    if (nameVal.length < 3) {
      nameError.textContent =
        "Please enter your full name (at least 3 characters).";
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailVal)) {
      emailError.textContent = "Please enter a valid email address.";
      isValid = false;
    }

    if (!/^\d{10}$/.test(phoneVal)) {
      phoneError.textContent = "Please enter a valid 10-digit phone number.";
      isValid = false;
    }

    if (messageVal.length < 10) {
      messageError.textContent =
        "Please enter a message of at least 10 characters.";
      isValid = false;
    }

    if (isValid) {
      const confirmSubmit = confirm(
        `Submit enquiry for "${tourVal}" (${foodVal})?`,
      );
      if (confirmSubmit) {
        alert(
          `Thank you, ${nameVal}! Your Travelo enquiry for ${tourVal} (${foodVal}) has been received.`,
        );
        successMsg.textContent = `Enquiry confirmed for ${nameVal} — ${tourVal} (${foodVal}). Our coordinator will contact you shortly!`;
        enquiryForm.reset();
      }
    }
  });
});
