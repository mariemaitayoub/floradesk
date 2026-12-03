import { getdata } from "./api/plantsService.js";
import { renderPlants } from "./dom/renderPlants.js";
import { renderKpis } from "./dom/renderKpis.js";
import { filtre_search, filtre_par_categorie, sort } from "./utils/filters.js";
import { setupModal } from './dom/modal.js'
import { getWeather } from "./api/weatherService.js";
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
    sort(plants);
    const w = await getWeather()

}
init();