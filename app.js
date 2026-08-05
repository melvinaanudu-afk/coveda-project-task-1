/* BASKET COUNTER, DOM & CHECKOUT */
let count = 0;

const countDisplay = document.getElementById('counter-value');
const countMsg = document.getElementById('counter-msg');
const navCartCount = document.getElementById('nav-cart-count');
const btnIncrement = document.getElementById('btn-increment');
const btnDecrement = document.getElementById('btn-decrement');
const btnReset = document.getElementById('btn-reset');
const btnCheckout = document.getElementById('btn-checkout');
const checkoutAlert = document.getElementById('checkout-alert');

function updateCounterDisplay() {
  countDisplay.textContent = count;
  navCartCount.textContent = count;

  if (count <= 0) {
    btnDecrement.disabled = true;
    btnCheckout.disabled = true;
    countMsg.textContent = "Your basket is empty";
  } else {
    btnDecrement.disabled = false;
    btnCheckout.disabled = false;
    countMsg.textContent = `You have ${count} item(s) in your basket`;
  }
}

btnIncrement.addEventListener('click', () => {
  count++;
  updateCounterDisplay();
});

btnDecrement.addEventListener('click', () => {
  if (count > 0) {
    count--;
    updateCounterDisplay();
  }
});

btnReset.addEventListener('click', () => {
  count = 0;
  updateCounterDisplay();
});

document.querySelectorAll('.btn-add-cart').forEach(button => {
  button.addEventListener('click', () => {
    count++;
    updateCounterDisplay();
  });
});

// Checkout action
btnCheckout.addEventListener('click', () => {
  if (count > 0) {
    checkoutAlert.style.display = 'block';
    count = 0;
    updateCounterDisplay();

    setTimeout(() => {
      checkoutAlert.style.display = 'none';
    }, 4000);
  }
});

/* INTERACTIVE FORM VALIDATION */
const form = document.getElementById('registration-form');
const fullnameInput = document.getElementById('fullname');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const passwordInput = document.getElementById('password');
const successAlert = document.getElementById('form-success');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[0-9]{11}$/;

function validateField(input, group, condition) {
  if (condition) {
    group.classList.remove('error');
    return true;
  } else {
    group.classList.add('error');
    return false;
  }
}

fullnameInput.addEventListener('blur', () => {
  validateField(fullnameInput, document.getElementById('group-fullname'), fullnameInput.value.trim().length >= 3);
});

emailInput.addEventListener('blur', () => {
  validateField(emailInput, document.getElementById('group-email'), emailRegex.test(emailInput.value.trim()));
});

phoneInput.addEventListener('blur', () => {
  validateField(phoneInput, document.getElementById('group-phone'), phoneRegex.test(phoneInput.value.trim()));
});

passwordInput.addEventListener('blur', () => {
  validateField(passwordInput, document.getElementById('group-password'), passwordInput.value.length >= 6);
});

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const isNameValid = validateField(fullnameInput, document.getElementById('group-fullname'), fullnameInput.value.trim().length >= 3);
  const isEmailValid = validateField(emailInput, document.getElementById('group-email'), emailRegex.test(emailInput.value.trim()));
  const isPhoneValid = validateField(phoneInput, document.getElementById('group-phone'), phoneRegex.test(phoneInput.value.trim()));
  const isPasswordValid = validateField(passwordInput, document.getElementById('group-password'), passwordInput.value.length >= 6);

  if (isNameValid && isEmailValid && isPhoneValid && isPasswordValid) {
    successAlert.style.display = 'block';
    form.reset();

    setTimeout(() => {
      successAlert.style.display = 'none';
    }, 4000);
  }
});