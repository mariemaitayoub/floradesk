import { getdata } from "./api/plantsService.js";
import { renderPlants, setupDelete } from "./dom/renderPlants.js";
import { renderKpis } from "./dom/renderKpis.js";
import { filtre_search, filtre_par_categorie, sort } from "./utils/filters.js";
import { setupModal } from './dom/modal.js'
import { setupWeather } from "./dom/renderWeather.js";
import { loadPlants } from "./utils/storage.js";


let plants = [];
async function init() {
        plants = loadPlants();
    if (!plants) {
        plants = await getdata();
    }
    console.log(plants)
    renderPlants(plants);
    renderKpis(plants);
    filtre_search(plants);
    filtre_par_categorie(plants);
    setupModal(plants);
    setupDelete(plants);
    sort(plants);
    setupWeather();
}
init();