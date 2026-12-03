import { renderKpis } from "./renderKpis.js";
import { renderPlants } from "./renderPlants.js";
import { savePlants } from "../utils/storage.js";


export function setupModal(list) {
    const modal = document.querySelector(".modal-edit");
    const title = document.getElementById("modal-title");
    const form = document.getElementById("plant-form");
    const btn = document.getElementById("btn-add");
    const closeBtn = document.getElementById("close-modal");
    const saveBtn = document.getElementById("save-btn");
    const grid = document.getElementById("plants-grid");

    let plantToEdit = null;

    btn.addEventListener('click', () => {
        plantToEdit = null;
        title.textContent = "Ajouter une plante";
        form.reset();
        modal.classList.remove("hidden");
    });

    grid.addEventListener("click", (e) => {
        if (e.target.classList.contains("edit-btn")) {
            const id = e.target.getAttribute("data-id");
            plantToEdit = list.find((p) => p.id === id);
            if (!plantToEdit) return;

            document.getElementById("plant-name").value = plantToEdit.name;
            document.getElementById("plant-scientific").value = plantToEdit.scientificName;
            document.getElementById("plant-category").value = plantToEdit.category;
            document.getElementById("plant-exposition").value = plantToEdit.exposition;
            document.getElementById("plant-watering").value = plantToEdit.watering || "Modéré";
            document.getElementById("plant-quantity").value = plantToEdit.quantity;
            document.getElementById("plant-price").value = plantToEdit.price;
            document.getElementById("plant-image").value = plantToEdit.image;

            title.textContent = "Modifier la plante";
            modal.classList.remove("hidden");
        }
    });

    closeBtn.addEventListener("click", () => {
        modal.classList.add("hidden");
    });

    saveBtn.addEventListener("click", () => {
        const name = document.getElementById("plant-name").value.trim();
        const scientificName = document.getElementById("plant-scientific").value.trim();
        const category = document.getElementById("plant-category").value;
        const exposition = document.getElementById("plant-exposition").value;
        const watering = document.getElementById("plant-watering").value;
        const qtyValue = document.getElementById("plant-quantity").value;
        const priceValue = document.getElementById("plant-price").value;
        const image = document.getElementById("plant-image").value.trim();

        if (name === "" || qtyValue === "" || priceValue === "") {
            alert("Merci de remplir le nom, la quantité et le prix !");
            return;
        }

        const quantity = Number(qtyValue);
        const price = Number(priceValue);

        if (plantToEdit === null) {
            list.unshift({
                id: "plt-" + Date.now(),
                name: name,
                scientificName: scientificName,
                category: category,
                exposition: exposition,
                watering: watering,
                quantity: quantity,
                price: price,
                image: image || "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=600&q=80"
            });
        } else {
            plantToEdit.name = name;
            plantToEdit.scientificName = scientificName;
            plantToEdit.category = category;
            plantToEdit.exposition = exposition;
            plantToEdit.watering = watering;
            plantToEdit.quantity = quantity;
            plantToEdit.price = price;
            if (image !== "") {
                plantToEdit.image = image;
            }
        }
        savePlants(list);

        form.reset();
        modal.classList.add('hidden');
        renderKpis(list);
        renderPlants(list);
    });
}



