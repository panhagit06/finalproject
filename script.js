document.addEventListener("DOMContentLoaded", () => {
  // --- DOM Elements ---
  const hamburgerMenu = document.getElementById("hamburger-menu")
  const mobileNav = document.getElementById("mobile-nav")
  const navLinks = mobileNav.querySelectorAll("a")
  const desktopNavLinks = document.querySelectorAll(".desktop-nav a")
  const cartIcon = document.querySelector(".cart-icon")
  const cartCounter = document.querySelector(".cart-counter")
  const cartDropdown = document.querySelector(".cart-dropdown")
  const cartItemsContainer = document.querySelector(".cart-items")
  const cartTotalElement = document.querySelector(".cart-total")
  const addToCartButtons = document.querySelectorAll(".add-to-cart-btn")
  const heroShopNowBtn = document.querySelector(".hero-section .primary-btn")
  const contactForm = document.getElementById("contact-form")
  const mainImage = document.getElementById('mainImg');
  const thumbnails = document.querySelectorAll('.thumbnails img');

  // --- Image Thumbnail Switch ---
  thumbnails.forEach(thumbnail => {
    thumbnail.addEventListener('click', () => {
      const newSrc = thumbnail.getAttribute('src');
      mainImage.setAttribute('src', newSrc);
    });
  });

  // --- Cart Setup ---
  let cart = JSON.parse(localStorage.getItem("cart")) || []

  function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart))
  }

  function updateCartCounter() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
    cartCounter.textContent = totalItems
    cartCounter.style.display = totalItems > 0 ? "flex" : "none"
  }

  function renderCartDropdown() {
    cartItemsContainer.innerHTML = ""
    let total = 0

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '<p class="empty-cart-message">Your cart is empty.</p>'
    } else {
      cart.forEach((item) => {
        const cartItem = document.createElement("div")
        cartItem.classList.add("cart-item")
        cartItem.innerHTML = `
          <img src="${item.image}" alt="${item.name}">
          <div class="cart-item-details">
            <h4>${item.name}</h4>
            <p>${item.quantity} x $${item.price.toFixed(2)}</p>
          </div>
          <button class="cart-item-remove" data-id="${item.id}">Remove</button>
        `
        cartItemsContainer.appendChild(cartItem)
        total += item.price * item.quantity
      })

      document.querySelectorAll(".cart-item-remove").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const id = e.target.dataset.id
          cart = cart.filter(item => item.id !== id)
          saveCart()
          updateCartCounter()
          renderCartDropdown()
        })
      })
    }

    cartTotalElement.textContent = total.toFixed(2)
  }

  // --- Hamburger Menu Toggle ---
  hamburgerMenu.addEventListener("click", () => {
    mobileNav.classList.toggle("active")
    hamburgerMenu.classList.toggle("open")
  })

  // --- Cart Dropdown Toggle ---
  function toggleCartDropdown() {
    cartDropdown.classList.toggle("open")
  }

  cartIcon.addEventListener("click", (e) => {
    e.stopPropagation()
    toggleCartDropdown()
  })

  // --- Close dropdowns if clicked outside ---
  function closeAllDropdowns(event) {
    if (!mobileNav.contains(event.target) && !hamburgerMenu.contains(event.target)) {
      mobileNav.classList.remove("active")
      hamburgerMenu.classList.remove("open")
    }
    if (!cartDropdown.contains(event.target) && !cartIcon.contains(event.target)) {
      cartDropdown.classList.remove("open")
    }
  }
  document.addEventListener("click", closeAllDropdowns)

  // --- Smooth Scroll for Nav Links ---
  document.querySelectorAll('.desktop-nav a, .mobile-nav a').forEach(link => {
    link.addEventListener("click", function(e) {
      e.preventDefault()
      const targetId = this.getAttribute("href").substring(1)
      const targetElement = document.getElementById(targetId)
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" })
      }
      // Close mobile nav after click
      mobileNav.classList.remove("active")
      hamburgerMenu.classList.remove("open")
    })
  })

  // --- Hero Section "Shop Now" Button ---
  heroShopNowBtn.addEventListener("click", e => {
    e.preventDefault()
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" })
  })

  // --- Add to Cart Buttons ---
  addToCartButtons.forEach(btn => {
    btn.addEventListener("click", e => {
      const card = e.target.closest(".product-card")
      const product = {
        id: card.dataset.id,
        name: card.dataset.name,
        price: parseFloat(card.dataset.price),
        image: card.querySelector("img").src, // always gets actual image
        quantity: 1
      }
      const existing = cart.find(item => item.id === product.id)
      if (existing) existing.quantity++
      else cart.push(product)
      saveCart()
      updateCartCounter()
      renderCartDropdown()
    })
  })

  // --- Contact Form Validation ---
  function validateForm(event) {
    event.preventDefault()
    let isValid = true

    const name = document.getElementById("name")
    const email = document.getElementById("email")
    const message = document.getElementById("message")
    const nameError = document.getElementById("name-error")
    const emailError = document.getElementById("email-error")
    const messageError = document.getElementById("message-error")
    const formSuccess = document.getElementById("form-success")

    nameError.style.display = "none"
    emailError.style.display = "none"
    messageError.style.display = "none"
    formSuccess.style.display = "none"

    if (name.value.trim() === "") { nameError.textContent = "Name is required."; nameError.style.display = "block"; isValid = false }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (email.value.trim() === "") { emailError.textContent = "Email is required."; emailError.style.display = "block"; isValid = false }
    else if (!emailPattern.test(email.value.trim())) { emailError.textContent = "Enter a valid email."; emailError.style.display = "block"; isValid = false }
    if (message.value.trim() === "") { messageError.textContent = "Message is required."; messageError.style.display = "block"; isValid = false }

    if (isValid) {
      formSuccess.textContent = "Message sent successfully!"
      formSuccess.style.display = "block"
      contactForm.reset()
      formSuccess.scrollIntoView({ behavior: "smooth", block: "center" })
    }
  }

  contactForm.addEventListener("submit", validateForm)

  // --- Initial Load ---
  updateCartCounter()
  renderCartDropdown()
})
