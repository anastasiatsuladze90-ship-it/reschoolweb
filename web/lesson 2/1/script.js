const form = document.getElementById("create-cards");
const cards = document.getElementById("cards-div");

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const name = document.getElementById("name").value.trim();

  if (!title || !name) return;

  const card = document.createElement('div');
  card.className = 'card';

  card.innerHTML = `
    <ul>
        <li>${title}</li>
        <li>${name}</li>
    </ul>
    <button class="delete-btn">Delete</button>
  `;

cards.appendChild(card);
  form.reset();
});

cards.addEventListener('click', (e) => {
  if (e.target.classList.contains('delete-btn')) {
    e.target.parentElement.remove();
  }
});