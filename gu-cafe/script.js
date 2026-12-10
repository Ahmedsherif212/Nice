function toggleTheme() {
      const dark = document.body.classList.toggle('dark');
      return dark;
    }

document.getElementById('theme').addEventListener('click', () => {
    const dark = toggleTheme();
    console.log(dark, document.body.className);
});


let count = 0;
let counterInHTML = document.getElementById("badge");

document.querySelectorAll('.add').forEach(button => {
  button.addEventListener('click', addCounter);
});


function addCounter(){
      count++;
      counterInHTML.textContent = `Order: ${count}`;
      console.log(count);
}


const searchInput = document.getElementById('search');
const menuItems = document.querySelectorAll('#menu .item');

searchInput.addEventListener('input', function() {
const query = searchInput.value.toLowerCase().trim();

menuItems.forEach(item => {
    const itemName = item.dataset.name.toLowerCase();
    if (itemName.includes(query)) {
      item.style.display = ''; 
    } else {
      item.style.display = 'none';
    }
  });
});

const orderForm = document.getElementById('order-form');
const nameInput = document.getElementById('name');
const timeSelect = document.getElementById('time');
const msg = document.getElementById('msg');

orderForm.addEventListener('submit', function(event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const time = timeSelect.value;

  if (name === '') {
    msg.textContent = 'Please type your name';
    msg.className = 'error';
  } else {
    msg.textContent = `Thanks, ${name}! Pick up at ${time}`;
    msg.className = 'ok';
  }
});
