import { renderKpis } from "./renderKpis.js";
import { savePlants } from "../utils/storage.js";

export function renderPlants(list) {
    const grid = document.getElementById("plants-grid");
    grid.innerHTML = "";

    if (list.length === 0) {
        grid.innerHTML = `<p class="col-span-full text-center text-slate-500 py-8">Aucune plante trouvée.</p>`;
        return;
    }

    list.forEach(p => {
        grid.innerHTML += `
        <article class="bg-white border rounded-xl p-4 flex flex-col gap-3" data-id="${p.id}">
        <img src="${p.image}" alt="${p.name}" class="w-full h-44 object-cover rounded-lg">

        <div class="flex justify-between items-center text-xs">
          <span class="bg-gray-100 px-2 py-1 rounded">${p.category}</span>
          ${p.quantity <= 5 ? '<span class="bg-red-600 text-white px-2 py-1 rounded">Stock critique</span>' : ''}
        </div>

        <div>
          <h3 class="name font-bold text-lg">${p.name}</h3>
          <p class="text-xs text-gray-500">${p.scientificName}</p>
        </div>

        <p class="text-sm">Exposition : ${p.exposition}</p>

        <div class="flex justify-between font-bold">
          <span class="${p.quantity <= 5 ? 'text-red-600' : 'text-slate-700'}">Stock : ${p.quantity}</span>
          <span class="text-[#234231]">${p.price} DH</span>
        </div>

        <div class="flex gap-2">
          <button data-id="${p.id}" class="edit-btn flex-1 border py-2 rounded-lg text-sm">Modifier</button>
          <button data-id="${p.id}" class="delete-btn flex-1 bg-red-100 text-red-700 py-2 rounded-lg text-sm">Supprimer</button>
        </div>
      </article>
    `;
    });
}

export function setupDelete(list) {
    const grid = document.getElementById("plants-grid");

    grid.addEventListener("click", (e) => {
        if (e.target.classList.contains("delete-btn")) {
            const id = e.target.getAttribute("data-id");
            if (!confirm("Voulez-vous vraiment supprimer cette plante ?")) return;

            const index = list.findIndex((p) => p.id === id);
            if (index !== -1) {
                list.splice(index, 1);
            }

            savePlants(list);
            renderPlants(list);
            renderKpis(list);
        }
    });
}