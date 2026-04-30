

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("orderForm");
  const quantityInput = document.getElementById("quantity");
  const totalPriceDisp = document.getElementById("totalPrice");
  const totalQtyDisp = document.getElementById("totalQty");
  const submitBtn = document.getElementById("submitBtn");
  const successMessage = document.getElementById("successMessage");


// URL CORRIGÉE (Elle était doublée)
  const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzXfBLXfIiycce6Cg6K6qC_Rl-5vcU0-p2wRPj3N033ycXcpTF-5bFMKb2aqZv_-y3x/exec"; 

  const UNIT_PRICE = 38;

  function updateDisplay() {
    const qty = parseInt(quantityInput.value) || 1;
    const total = (qty * UNIT_PRICE).toFixed(2);
    totalPriceDisp.textContent = `${total} dinar`;
    totalQtyDisp.textContent = `${qty} article${qty > 1 ? "s" : ""}`;
  }

  quantityInput.addEventListener("input", updateDisplay);

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      // 1. RÉCUPÉRATION DES VALEURS
      const fullname = document.getElementById("fullname").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const city = document.getElementById("city").value.trim();
      const address = document.getElementById("address").value.trim();
      const quantity = quantityInput.value;
      const notes = document.getElementById("notes").value.trim();

      // 2. CONDITIONS DE SÉCURITÉ (Validation)
      
      // Vérifier si les champs obligatoires sont vides
      if (!fullname || !phone || !city || !address) {
        alert("Veuillez remplir tous les champs obligatoires.");
        return; // On arrête tout
      }

      // Vérifier si le numéro de téléphone est valide (8 chiffres exactement)
      const phoneRegex = /^[0-9]{8}$/;
      if (!phoneRegex.test(phone)) {
        alert("Le numéro de téléphone doit contenir exactement 8 chiffres.");
        return; // On arrête tout
      }

      // 3. ENVOI SI TOUT EST OK
      successMessage.style.display = "none";
      submitBtn.disabled = true;
      submitBtn.textContent = "Envoi en cours...";

      const payload = {
        fullname: fullname,
        phone: phone,
        city: city,
        quantity: quantity,
        address: address,
        notes: notes
      };

      try {
        await fetch(SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        successMessage.style.display = "block";
        form.reset();
        updateDisplay();

      } catch (error) {
        alert("Erreur technique. Réessayez plus tard.");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Envoyer la commande";
      }
    });
  }
});