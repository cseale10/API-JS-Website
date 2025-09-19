const API_URL = "https://rickandmortyapi.com/api/character";
let collection = [];
let favorites = [];
let sortCollectionAsc = true;
let sortFavoritesAsc = true;

// Fetch Data
async function fetchData() {
  const res = await fetch(API_URL);
  const data = await res.json();
  collection = data.results.slice(0, 30); // limit 30
  render();
}

// Render Lists
function render() {
  renderList(collection, document.getElementById("collectionList"), true);
  renderList(favorites, document.getElementById("favoritesList"), false);
  renderStats(collection, document.getElementById("collectionStats"));
  renderStats(favorites, document.getElementById("favoritesStats"));
}

function renderList(list, container, isCollection) {
  container.innerHTML = "";
  list.forEach((item) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div>
        <strong>${item.name}</strong><br>
        Species: ${item.species}<br>
        Status: ${item.status}
      </div>
    `;
    const btn = document.createElement("button");
    btn.textContent = isCollection ? "Add" : "Remove";
    btn.onclick = () => toggleFavorite(item, isCollection);
    card.appendChild(btn);
    container.appendChild(card);
  });
}

function renderStats(list, container) {
  const counts = list.reduce((acc, item) => {
    acc[item.status] = (acc[item.status] || 0) + 1;
    return acc;
  }, {});
  container.textContent = `Alive: ${counts["Alive"] || 0}, Dead: ${
    counts["Dead"] || 0
  }, Unknown: ${counts["unknown"] || counts["Unknown"] || 0}`;
}

// Add / Remove Favorites
function toggleFavorite(item, fromCollection) {
  if (fromCollection) {
    collection = collection.filter((i) => i.id !== item.id);
    favorites.push(item);
  } else {
    favorites = favorites.filter((i) => i.id !== item.id);
    collection.push(item);
  }
  render();
}

// Sort
function sortList(list, asc) {
  return list.sort((a, b) =>
    asc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
  );
}

document.getElementById("sortCollection").addEventListener("click", () => {
  sortCollectionAsc = !sortCollectionAsc;
  collection = sortList(collection, sortCollectionAsc);
  render();
});

document.getElementById("sortFavorites").addEventListener("click", () => {
  sortFavoritesAsc = !sortFavoritesAsc;
  favorites = sortList(favorites, sortFavoritesAsc);
  render();
});

// Init
fetchData();
