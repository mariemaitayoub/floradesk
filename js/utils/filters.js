import { renderPlants } from "../dom/renderPlants.js";
import { renderKpis } from "../dom/renderKpis.js";

function setActiveButton(buttons, clickedBtn) {
    buttons.forEach(b => {
        b.classList.remove("bg-[#234231]", "text-white");
        b.classList.add("bg-white", "border");
    });
    clickedBtn.classList.remove("bg-white", "border");
    clickedBtn.classList.add("bg-[#234231]", "text-white");
}

export function filtre_search(list) {
    const recherche = document.querySelector(".recherche");
    recherche.addEventListener('input', () => {
        const text = recherche.value.toLowerCase();

        const filtered = list.filter(e => {
            return (e.name.toLowerCase().includes(text) || e.scientificName.toLowerCase().includes(text));
        });
        renderPlants(filtered);
        renderKpis(filtered);
    });
}

export function filtre_par_categorie(list) {
    const boutton = document.querySelectorAll(".filtre button");
    boutton.forEach(btn => {
        btn.addEventListener('click', () => {
            setActiveButton(boutton, btn);
            const text = btn.textContent.trim();

            let filtered = [];
            if (text === 'Toutes') {
                filtered = list;
            } else if (text === 'Intérieur') {
                filtered = list.filter(p => p.category === "Plante d'intérieur");
            } else if (text === 'Aromatique') {
                filtered = list.filter(p => p.category === "Aromatique");
            } else if (text === 'Fruitier') {
                filtered = list.filter(p => p.category === 'Arbre fruitier');
            } else if (text === 'Succulente') {
                filtered = list.filter(p => p.category === "Succulente");
            } else if (text === 'Stock critique') {
                filtered = list.filter(p => p.quantity <= 5);
            }
            renderKpis(filtered);
            renderPlants(filtered);
        });
    });
}

export function sort(list) {
    const boutton = document.querySelectorAll(".trie button");
    boutton.forEach(btn => {
        btn.addEventListener('click', () => {
            setActiveButton(boutton, btn);
            const text = btn.textContent.trim();
            let sorted = [...list];

            if (text === 'Derniers ajouts') {
                sorted = list;
            } else if (text === 'Nom (A-Z)') {
                sorted.sort((a, b) => a.name.localeCompare(b.name));
            } else if (text === 'Nom (Z-A)') {
                sorted.sort((a, b) => b.name.localeCompare(a.name));
            } else if (text === 'Prix croissant') {
                sorted.sort((a, b) => a.price - b.price);
            } else if (text === 'Prix décroissant') {
                sorted.sort((a, b) => b.price - a.price);
            } else if (text === 'Stock') {
                sorted.sort((a, b) => a.quantity - b.quantity);
            }
            renderKpis(sorted);
            renderPlants(sorted);
        });
    });
}
