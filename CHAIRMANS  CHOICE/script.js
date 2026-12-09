// Edit menu names, descriptions, prices, photos and soldOut flags here.
const MENU = [
  {
    id: "spag-egg-sausage",
    category: "spaghetti",
    name: "Spag + Egg + Sausage",
    description: "Spaghetti with egg and sausage.",
    price: 20,
    image: "Spag Special 20.jpg",
    alt: "Chairman's Choice Spag Special menu poster, GH₵20",
    promo: true,
    soldOut: false
  },
  {
    id: "spag-egg-sausage-gizzard",
    category: "spaghetti",
    name: "Spag + Egg + Sausage + Gizzard",
    description: "Spaghetti with egg, sausage and gizzard.",
    price: 30,
    image: "Spag Special 30.jpg",
    alt: "Chairman's Choice Spag Special menu poster, GH₵30",
    promo: true,
    soldOut: false
  },
  {
    id: "assorted-coke",
    category: "spaghetti",
    name: "Assorted + Coke",
    description: "Assorted spaghetti served with Coke.",
    price: 40,
    image: "Assorted Spaghetti 40.jpg",
    alt: "Chairman's Choice assorted spaghetti menu poster",
    promo: true,
    soldOut: false
  },
  {
    id: "indomie-egg-sausage",
    category: "indomie",
    name: "Indomie + Egg + Sausage",
    description: "Indomie with egg and sausage.",
    price: 25,
    image: "Indomie Special 25.jpg",
    alt: "Indomie with egg and sausage",
    soldOut: false
  },
  {
    id: "indomie-egg-sausages",
    category: "indomie",
    name: "Indomie + Egg + Sausages",
    description: "Indomie with egg and sausages.",
    price: 30,
    image: "Indomie Special 30.jpg",
    alt: "Indomie with egg and sausages",
    soldOut: false
  },
  {
    id: "assorted-indomie",
    category: "indomie",
    name: "Assorted Indomie",
    description: "Egg, sausage, gizzard and Coke.",
    price: 45,
    image: "Assorted Indomie 45.jpg",
    alt: "Chairman's Choice assorted Indomie menu poster",
    promo: true,
    soldOut: false
  },
  {
    id: "special-anwamoo",
    category: "specials",
    name: "Special Anwamoo",
    description: "Choose your rice serving and add eggs, sausage or fried chicken.",
    price: 10,
    image: "Special Anwamoo 10.jpg",
    alt: "Special Anwamoo from Chairman's Choice",
    promo: true,
    customizations: [
      {
        id: "rice-serving",
        label: "Rice serving",
        hidePriceDelta: true,
        choices: [
          { value: "10", label: "GH₵10 serving", price: 0 },
          { value: "15", label: "GH₵15 serving", price: 5 },
          { value: "20", label: "GH₵20 serving", price: 10 }
        ]
      },
      {
        id: "egg",
        type: "quantity",
        label: "Number of eggs (GH₵3 each)",
        summaryLabel: "Eggs",
        unitPrice: 3
      },
      {
        id: "protein",
        label: "Sausage or fried chicken",
        choices: [
          { value: "none", label: "No extra", price: 0 },
          { value: "sausage", label: "Sausage", price: 3 },
          { value: "chicken-small", label: "Fried chicken (small)", price: 5 },
          { value: "chicken-large", label: "Fried chicken (large)", price: 10 }
        ]
      },
      {
        id: "chilli",
        label: "Chilli pepper",
        choices: [
          { value: "none", label: "No chilli pepper", price: 0 },
          { value: "add", label: "Add chilli pepper (free)", price: 0 }
        ]
      },
      {
        id: "tomato-sauce",
        label: "Tomato sauce",
        choices: [
          { value: "none", label: "No tomato sauce", price: 0 },
          { value: "add", label: "Add tomato sauce (free)", price: 0 }
        ]
      },
    ],
    soldOut: false
  },
  {
    id: "special-hot-tea",
    category: "specials",
    name: "Special Hot Tea",
    description: "Special hot tea with optional egg and toasted bread.",
    price: 10,
    image: "Special Hot Tea 10.jpg",
    alt: "Special Hot Tea from Chairman's Choice",
    promo: true,
    customizations: [
      {
        id: "drink",
        label: "Tea or drink",
        choices: [
          { value: "milo", label: "Milo", price: 0 },
          { value: "this-way", label: "This Way", price: 0 },
          { value: "cowbell-coffee", label: "Cowbell Coffee", price: 0 },
          { value: "lipton", label: "Lipton", price: 0 }
        ]
      },
      {
        id: "sugar",
        label: "Sugar level",
        choices: [
          { value: "no-sugar", label: "No sugar", price: 0 },
          { value: "low-sugar", label: "Low sugar", price: 0 },
          { value: "regular-sugar", label: "Regular sugar", price: 0 },
          { value: "extra-sugar", label: "Extra sugar", price: 0 }
        ]
      },
      {
        id: "egg",
        type: "quantity",
        label: "Number of eggs (GH₵3 each)",
        summaryLabel: "Eggs",
        unitPrice: 3
      },
      {
        id: "bread",
        label: "Toasted bread",
        choices: [
          { value: "none", label: "No bread", price: 0 },
          { value: "small", label: "Small", price: 3 },
          { value: "large", label: "Large", price: 5 }
        ]
      }
    ],
    soldOut: false
  }
];

const PEPPER_LEVELS = ["No pepper", "Mild", "Medium", "Hot"];
const STORAGE_KEY = "chairmans-choice-cart-v1";
const WHATSAPP_NUMBER = "233501950980";
const menuGrid = document.querySelector("#menu-grid");
const menuFilters = document.querySelector("#menu-filters");
const cartCount = document.querySelector("#cart-count");
const cartCountPanel = document.querySelector("#cart-count-panel");
const cartItems = document.querySelector("#cart-items");
const emptyCart = document.querySelector("#empty-cart");
const cartTotal = document.querySelector("#cart-total");
const subtotalElement = document.querySelector("#subtotal");
const cartConfirmation = document.querySelector("#cart-confirmation");
const cartStatus = document.querySelector("#cart-status");
const orderForm = document.querySelector("#order-form");
const deliveryFields = document.querySelector("#delivery-fields");
const yearElement = document.querySelector("#year");
const splashScreen = document.querySelector("#splash-screen");
const splashStartedAt = performance.now();
let splashDismissed = false;

let cart = loadCart();

function dismissSplash() {
  if (splashDismissed) return;
  splashDismissed = true;
  splashScreen.classList.add("is-leaving");
  window.setTimeout(() => splashScreen.remove(), 650);
}

window.addEventListener("load", () => {
  const displayDuration = 5000;
  window.setTimeout(dismissSplash, Math.max(0, displayDuration - (performance.now() - splashStartedAt)));
}, { once: true });
window.setTimeout(dismissSplash, 5000);

function formatPrice(amount) {
  return `GH₵${Number(amount).toFixed(2)}`;
}

function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new Error("Saved cart is not a list.");

    return parsed.filter((item) => {
      const product = MENU.find((menuItem) => menuItem.id === item.productId);
      return product
        && Number.isInteger(item.quantity)
        && item.quantity > 0
        && (!product.customizations || (item.selections === undefined || (item.selections && typeof item.selections === "object")))
        && (product.category === "specials" || PEPPER_LEVELS.includes(item.pepper));
    }).map((item) => {
      const product = MENU.find((menuItem) => menuItem.id === item.productId);
      return {
        ...item,
        pepper: item.pepper || "No pepper",
        selections: normalizeSelections(product, item.selections)
      };
    });
  } catch (error) {
    console.error("Could not read the saved Chairman's Choice cart.", error);
    cartStatus.textContent = "We couldn't restore your saved cart. Please add your items again.";
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.error("Could not save the Chairman's Choice cart.", error);
    cartStatus.textContent = "Your browser couldn't save the cart. Keep this page open while you order.";
  }
}

function getLinePrice(line) {
  const product = MENU.find((item) => item.id === line.productId);
  const extras = (product.customizations || []).reduce((total, group) => {
    if (group.type === "quantity") {
      return total + ((line.selections || {})[group.id] || 0) * group.unitPrice;
    }
    const choice = group.choices.find((option) => option.value === (line.selections || {})[group.id]);
    return total + (choice ? choice.price : 0);
  }, 0);
  return product.price + extras;
}

function normalizeSelections(product, selections = {}) {
  return (product.customizations || []).reduce((normalized, group) => {
    const value = selections[group.id];
    if (group.type === "quantity") {
      const quantity = Number(value);
      normalized[group.id] = Number.isInteger(quantity) && quantity >= 0
        ? quantity
        : value === "fried" || value === "cooked" ? 1 : 0;
      return normalized;
    }
    const validChoice = group.choices.some((choice) => choice.value === value);
    normalized[group.id] = validChoice ? value : group.choices[0].value;
    return normalized;
  }, {});
}

function getSelectionSummary(product, line) {
  return (product.customizations || []).flatMap((group) => {
    const value = (line.selections || {})[group.id];
    if (group.type === "quantity") {
      return value > 0
        ? [`${group.summaryLabel || group.label}: ${value}${value === 1 ? " egg" : " eggs"} (+${formatPrice(value * group.unitPrice)})`]
        : [];
    }
    const choice = group.choices.find((option) => option.value === value);
    if (!choice || choice.value === "none") return [];
    return [`${group.label}: ${choice.label}${choice.price && !group.hidePriceDelta ? ` (+${formatPrice(choice.price)})` : ""}`];
  });
}

function renderMenu(category = "all") {
  const visibleItems = category === "all" ? MENU : MENU.filter((item) => item.category === category);
  menuGrid.innerHTML = visibleItems.map((item) => `
      <article class="menu-card" data-product="${item.id}">
        <div class="menu-card-image${item.promo ? " menu-card-promo" : ""}">
          <img src="${item.image}" alt="${item.alt}" width="768" height="768" loading="lazy">
          <span class="menu-price">${formatPrice(item.price)}</span>
          ${item.soldOut ? '<span class="sold-out-label">Sold out</span>' : ""}
        </div>
        <div class="menu-card-body">
          <span class="menu-category">${item.category === "indomie" ? "INDOMIE" : item.category === "spaghetti" ? "SPAGHETTI" : "SPECIALS"}</span>
          <h3>${item.name}</h3>
          <p class="menu-description">${item.description}</p>
          ${item.customizations
    ? `<div class="customize-options">
            <p class="customize-title">Choose your options</p>
            <div class="menu-options">
              ${item.customizations.map((group) => group.type === "quantity" ? `
                <label class="field">${group.label}
                  <input class="customization-input" data-option="${group.id}" type="number" min="0" step="1" value="0" required inputmode="numeric" aria-label="${group.label} for ${item.name}">
                </label>` : `
                <label class="field">${group.label}
                  <select class="addon-select" data-option="${group.id}" aria-label="${group.label} for ${item.name}">
                    ${group.choices.map((choice) => `<option value="${choice.value}">${choice.label}${choice.price && !group.hidePriceDelta ? ` (+${formatPrice(choice.price)})` : ""}</option>`).join("")}
                  </select>
                </label>`).join("")}
            </div>
          </div>`
    : `<details class="customize-options">
            <summary>Choose pepper level</summary>
            <div class="menu-options">
              <label class="field">Pepper level
                <select class="pepper-select" aria-label="Pepper level for ${item.name}">
                  ${PEPPER_LEVELS.map((level) => `<option value="${level}">${level}</option>`).join("")}
                </select>
              </label>
            </div>
          </details>`}
          <button class="button button-green add-button" type="button" data-add="${item.id}" ${item.soldOut ? "disabled" : ""}>${item.soldOut ? "Sold out" : "Add to cart"}</button>
        </div>
      </article>`).join("");
}

function renderCart() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + getLinePrice(item) * item.quantity, 0);
  cartCount.textContent = String(count);
  cartCountPanel.textContent = String(count);
  emptyCart.hidden = count > 0;
  cartTotal.hidden = count === 0;
  cartConfirmation.hidden = count === 0;
  subtotalElement.textContent = formatPrice(subtotal);

  cartItems.innerHTML = cart.map((line, index) => {
    const product = MENU.find((item) => item.id === line.productId);
    const options = [
      ...(product.customizations ? getSelectionSummary(product, line) : [line.pepper]),
      ...(product.customizations && !getSelectionSummary(product, line).length ? ["No extras"] : [])
    ].join(" · ");
    const lineTotal = getLinePrice(line) * line.quantity;
    return `
      <article class="cart-item">
        <div>
          <p class="cart-item-title">${product.name}</p>
          <p class="cart-item-meta">${options}</p>
        </div>
        <span class="cart-item-price">${formatPrice(lineTotal)}</span>
        <div class="cart-item-controls">
          <button class="quantity-button" type="button" data-quantity="${index}" data-change="-1" aria-label="Decrease quantity of ${product.name}">−</button>
          <span class="quantity-value">${line.quantity}</span>
          <button class="quantity-button" type="button" data-quantity="${index}" data-change="1" aria-label="Increase quantity of ${product.name}">+</button>
          <button class="remove-button" type="button" data-remove="${index}" aria-label="Remove ${product.name} from cart">Remove</button>
        </div>
      </article>`;
  }).join("");
}

function updateDeliveryFields() {
  const fulfilment = orderForm.elements.fulfilment.value;
  const deliverySelected = fulfilment === "Delivery";
  deliveryFields.hidden = !deliverySelected;
  orderForm.elements.location.required = deliverySelected;
  orderForm.elements.landmark.required = deliverySelected;
  orderForm.elements.location.disabled = !deliverySelected;
  orderForm.elements.landmark.disabled = !deliverySelected;
}

function setStatus(message) {
  cartStatus.textContent = message;
}

menuGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (!button) return;

  const card = button.closest(".menu-card");
  const product = MENU.find((item) => item.id === button.dataset.add);
  const eggCountInput = card.querySelector(".customization-input");
  if (eggCountInput && !eggCountInput.checkValidity()) {
    eggCountInput.reportValidity();
    return;
  }
  const pepper = product.customizations ? "No pepper" : card.querySelector(".pepper-select").value;
  const selections = product.customizations
    ? normalizeSelections(product, [...card.querySelectorAll(".addon-select, .customization-input")].reduce((selected, input) => {
      selected[input.dataset.option] = input.value;
      return selected;
    }, {}))
    : {};
  const key = [product.id, pepper, ...Object.values(selections)].join("|");
  const existing = cart.find((line) => line.key === key);
  if (existing) existing.quantity += 1;
  else cart.push({ key, productId: product.id, pepper, selections, quantity: 1 });

  setStatus(`${product.name} added to your cart for ${formatPrice(getLinePrice({ productId: product.id, selections }))}.`);
  saveCart();
  renderCart();
});

menuFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  menuFilters.querySelectorAll("[data-category]").forEach((filter) => {
    const selected = filter === button;
    filter.classList.toggle("is-active", selected);
    filter.setAttribute("aria-pressed", String(selected));
  });
  renderMenu(button.dataset.category);
});

cartItems.addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if (quantityButton) {
    const index = Number(quantityButton.dataset.quantity);
    const change = Number(quantityButton.dataset.change);
    if (!Number.isInteger(index) || !cart[index]) return;
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) cart.splice(index, 1);
  } else if (removeButton) {
    const index = Number(removeButton.dataset.remove);
    if (!Number.isInteger(index) || !cart[index]) return;
    cart.splice(index, 1);
  } else {
    return;
  }
  setStatus("");
  saveCart();
  renderCart();
});

orderForm.addEventListener("change", (event) => {
  if (event.target.name === "fulfilment") updateDeliveryFields();
});

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();
  setStatus("");

  if (cart.length === 0) {
    setStatus("Your cart is empty. Add something from the menu first.");
    document.querySelector("#menu").scrollIntoView({ behavior: "smooth" });
    return;
  }

  updateDeliveryFields();
  if (!orderForm.reportValidity()) return;

  const formData = new FormData(orderForm);
  const name = String(formData.get("name")).trim();
  const phone = String(formData.get("phone")).trim();
  const fulfilment = String(formData.get("fulfilment"));
  const payment = String(formData.get("payment"));
  const location = String(formData.get("location") || "").trim();
  const landmark = String(formData.get("landmark") || "").trim();
  const notes = String(formData.get("notes") || "").trim();

  if (!name || !phone || (fulfilment === "Delivery" && (!location || !landmark))) {
    setStatus("Please complete all required details before continuing.");
    return;
  }

  const subtotal = cart.reduce((total, line) => total + getLinePrice(line) * line.quantity, 0);
  const itemLines = cart.map((line) => {
    const product = MENU.find((item) => item.id === line.productId);
    const options = product.customizations
      ? getSelectionSummary(product, line)
      : [`Pepper: ${line.pepper}`];
    return `• ${product.name}${options.length ? ` (${options.join(", ")})` : ""} × ${line.quantity} — ${formatPrice(getLinePrice(line) * line.quantity)}`;
  });
  const details = [
    `Name: ${name}`,
    `Customer phone: ${phone}`,
    `Order type: ${fulfilment}`,
    ...(fulfilment === "Delivery" ? [`Location: ${location}`, `Landmark: ${landmark}`] : []),
    `Payment: ${payment}`,
    ...(notes ? [`Notes: ${notes}`] : [])
  ];
  const message = [
    "New Order - Chairman's Choice",
    "",
    "ORDER",
    ...itemLines,
    "",
    `Subtotal: ${formatPrice(subtotal)}`,
    "Delivery fee and final order to be confirmed on WhatsApp.",
    "",
    "CUSTOMER DETAILS",
    ...details
  ].join("\n");
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

yearElement.textContent = String(new Date().getFullYear());
renderMenu();
updateDeliveryFields();
renderCart();
