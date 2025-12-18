// --- القائمة الجانبية للموبايل ---
const mobileBtn = document.getElementById('mobile-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileBtn) {
  mobileBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

// --- نظام سلة المشتريات ---

// 1. إضافة منتج للسلة
function addToCart(name, price, img) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existingItem = cart.find(item => item.name === name);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ name, price, img, quantity: 1 });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`تم إضافة ${name} إلى السلة بنجاح!`);
}

// 2. عرض المنتجات في صفحة cart.html
function displayCart() {
  const cartItemsContainer = document.getElementById('cart-items');
  const cartTotalElement = document.getElementById('cart-total');
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  if (!cartItemsContainer) return;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<tr><td colspan="5" class="py-10 text-center text-xl text-slate-400">سلتك فارغة حالياً.</td></tr>';
    if (cartTotalElement) cartTotalElement.innerText = '0';
    return;
  }

  let total = 0;
  cartItemsContainer.innerHTML = '';

  cart.forEach((item, index) => {
    const subtotal = item.price * item.quantity;
    total += subtotal;
    cartItemsContainer.innerHTML += `
            <tr class="border-b border-slate-700">
                <td class="py-4 flex items-center gap-4">
                    <img src="${item.img}" class="w-16 h-16 rounded-lg object-cover">
                    <span>${item.name}</span>
                </td>
                <td class="py-4">${item.price} EGP</td>
                <td class="py-4 text-center">
                    <div class="flex items-center justify-center gap-3">
                        <button onclick="updateQuantity(${index}, -1)" class="bg-slate-700 px-2 rounded hover:bg-violet-500">-</button>
                        <span class="font-bold">${item.quantity}</span>
                        <button onclick="updateQuantity(${index}, 1)" class="bg-slate-700 px-2 rounded hover:bg-violet-500">+</button>
                    </div>
                </td>
                <td class="py-4 text-green-400 font-bold">${subtotal} EGP</td>
                <td class="py-4 text-center">
                    <button onclick="removeItem(${index})" class="text-red-500 hover:text-red-700"><i class="fa-solid fa-trash"></i></button>
                </td>
            </tr>
        `;
  });

  if (cartTotalElement) cartTotalElement.innerText = total.toLocaleString();
}

// 3. تحديث الكمية
window.updateQuantity = function(index, change) {
  let cart = JSON.parse(localStorage.getItem('cart'));
  cart[index].quantity += change;
  if (cart[index].quantity <= 0) cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  displayCart();
};

// 4. حذف عنصر
window.removeItem = function(index) {
  let cart = JSON.parse(localStorage.getItem('cart'));
  cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  displayCart();
};