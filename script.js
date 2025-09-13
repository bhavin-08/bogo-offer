const radios = document.querySelectorAll("input[name='unit']");
const totalPrice = document.getElementById("total-price");

radios.forEach(radio => {
  radio.addEventListener("change", () => {
    let price = radio.value;
    totalPrice.textContent = `$${price}.00 USD`;
  });
});
