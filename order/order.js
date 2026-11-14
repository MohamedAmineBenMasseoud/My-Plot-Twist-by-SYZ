document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("orderForm");
  if (!form) return;

  const quantityInput = document.getElementById("quantity");
  const totalPriceDisp = document.getElementById("totalPrice");
  const totalQtyDisp = document.getElementById("totalQty");
  const submitBtn = document.getElementById("submitBtn");
  const successMessage = document.getElementById("successMessage");
  const errorMessage = document.getElementById("errorMessage");

  const SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbzXfBLXfIiycce6Cg6K6qC_Rl-5vcU0-p2wRPj3N033ycXcpTF-5bFMKb2aqZv_-y3x/exec";

  const UNIT_PRICE = 38;

  // ---------- Quantity + total ----------
  function getQty() {
    const qty = parseInt(quantityInput.value, 10);
    return qty > 0 ? qty : 1;
  }

  function updateDisplay() {
    const qty = getQty();
    totalPriceDisp.textContent = `${(qty * UNIT_PRICE).toFixed(2)} dinar`;
    totalQtyDisp.textContent = `${qty} article${qty > 1 ? "s" : ""}`;
  }

  quantityInput.addEventListener("input", updateDisplay);

  const qtyMinus = document.getElementById("qtyMinus");
  const qtyPlus = document.getElementById("qtyPlus");

  if (qtyMinus && qtyPlus) {
    qtyMinus.addEventListener("click", () => {
      quantityInput.value = Math.max(1, getQty() - 1);
      updateDisplay();
    });
    qtyPlus.addEventListener("click", () => {
      quantityInput.value = getQty() + 1;
      updateDisplay();
    });
  }

  // ---------- Inline validation (same rules as before, no more alert popups) ----------
  function setError(id, message) {
    const input = document.getElementById(id);
    const group = input.closest(".form-group");
    const error = document.getElementById(`${id}-error`);

    group.classList.toggle("has-error", Boolean(message));
    if (error) error.textContent = message || "";

    if (message) {
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", `${id}-error`);
    } else {
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
    }
  }

  // "53 768 087", "+216 53 768 087" and "53768087" all become 8 digits
  function normalizePhone(raw) {
    let digits = raw.replace(/\D/g, "");
    if (digits.length === 11 && digits.startsWith("216")) digits = digits.slice(3);
    return digits;
  }

  ["fullname", "phone", "city", "address"].forEach((id) => {
    document.getElementById(id).addEventListener("input", () => setError(id, ""));
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();
    const phoneRaw = document.getElementById("phone").value.trim();
    const city = document.getElementById("city").value.trim();
    const address = document.getElementById("address").value.trim();
    const notes = document.getElementById("notes").value.trim();
    const phone = normalizePhone(phoneRaw);
    const quantity = String(getQty());

    successMessage.style.display = "none";
    errorMessage.style.display = "none";

    const required = "Ce champ est obligatoire.";
    const errors = {
      fullname: fullname ? "" : required,
      phone: !phoneRaw
        ? required
        : /^[0-9]{8}$/.test(phone)
          ? ""
          : "Le numéro de téléphone doit contenir exactement 8 chiffres.",
      city: city ? "" : required,
      address: address ? "" : required,
    };

    Object.entries(errors).forEach(([id, message]) => setError(id, message));

    const firstInvalid = Object.keys(errors).find((id) => errors[id]);
    if (firstInvalid) {
      document.getElementById(firstInvalid).focus();
      return;
    }

    // ---------- Send ----------
    submitBtn.disabled = true;
    submitBtn.textContent = "Envoi en cours...";

    const payload = { fullname, phone, city, quantity, address, notes };

    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      successMessage.style.display = "block";
      successMessage.scrollIntoView({ behavior: "smooth", block: "nearest" });
      form.reset();
      updateDisplay();
    } catch (error) {
      errorMessage.style.display = "block";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Envoyer la commande";
    }
  });
});
