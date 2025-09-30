let cart = [];

function addToCart(name, price) {
  cart.push({ name, price });
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById('cart-items');
  const totalElement = document.getElementById('total');
  const checkoutButton = document.getElementById('checkout-button');
  cartItems.innerHTML = '';
  let total = 0;

  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - ${item.price} MZN`;
    cartItems.appendChild(li);
    total += item.price;
  });

  totalElement.textContent = `Total: ${total} MZN`;

  checkoutButton.disabled = cart.length === 0;
}

function checkout() {
  const modal = document.getElementById('credentials');
  modal.style.display = 'flex';
}

function closeModal() {
  const modal = document.getElementById('credentials');
  modal.style.display = 'none';
}

function generateInvoice(name, location) {
  let orderText = `Pedido:\nNome: ${name}\nLocalização: ${location}\n\nItens:\n`;
  cart.forEach(item => {
    orderText += `${item.name} - ${item.price} MZN\n`;
  });

  orderText += `\nTotal: ${document.getElementById('total').textContent}`;

  return orderText;
}

function sendOrder() {
  if (cart.length === 0) {
    alert('Por favor, adicione itens ao carrinho antes de enviar o pedido.');
    return;
  }

  const name = document.getElementById('name').value;
  const location = document.getElementById('location').value;

  if (!name || !location) {
    alert('Por favor, preencha todas as credenciais.');
    return;
  }

  const invoiceText = generateInvoice(name, location);
  console.log(invoiceText); // Exibe a fatura no console para verificação

  const encodedText = encodeURIComponent(invoiceText);
  console.log(encodedText);
  const whatsappUrl = `https://api.whatsapp.com/message/LDGZEWWMULKYF1?text=${encodedText}`;
  console.log(whatsappUrl); // Exibe a URL no console para verificação
  window.open(whatsappUrl, '_blank');

  closeModal();

  cart = [];
  updateCart();
}

function scrollToCart() {
  const cartSection = document.getElementById('cart');
  cartSection.scrollIntoView({ behavior: 'smooth' });
}

window.onload = function() {
  closeModal();
};
