import { renderPlants } from "../dom/renderPlants.js";
import { renderKpis } from "../dom/renderKpis.js";

export function filtre_search(list) {
    const recherche = document.querySelector(".recherche");
    recherche.addEventListener('input', () => {
        const text = recherche.value.toLowerCase();

        const filtered = list.filter(e => {
            return (e.name.toLowerCase().includes(text) || e.scientificName.toLowerCase().includes(text))
        })
        renderPlants(filtered);
        renderKpis(filtered);
    })


}
export function filtre_par_categorie(list) {
    const boutton = document.querySelectorAll(".filtre button");
    boutton.forEach(btn => {
        btn.addEventListener('click', () => {
            const text = btn.textContent.trim();

            let filtered = [];
            if (text === 'Toutes') {
                filtered = list;
            } else if (text === 'Intérieur') {
                filtered = list.filter(p => p.  category === "Plante d'intérieur")
            } else if (text === 'Aromatique') {
                filtered = list.filter(p => p.category === "Aromatique")
            }else if (text === 'Fruitier'){
                filtered = list.filter(p=>p.category === 'Arbre fruitier');
            }
            else if (text === 'Succulente'){
                filtered = list.filter(p=>p.category === "Succulente")
            }
            else if(text === 'Stock critique'){
                filtered = list.filter(p=>p.quantity<=5);
            }
            renderKpis(filtered);
            renderPlants(filtered);
        })
    })
}

export function sort(list) {
    //hna selectionina dak div li kayjama3 lina les button 
    const boutton = document.querySelectorAll(".trie button");
    //kanmcho ndiro ecouter l kola button li selectionina 
    boutton.forEach(btn => {
        btn.addEventListener('click', () => {
            const text = btn.textContent.trim();
//hna kandiro fih clone l list bach nb9aw n sortiw f list li ghadi n7atoha f sorted 
            let sorted = [...list];
            
            if (text === 'Derniers ajouts') {
                sorted = list;
            } 
            //localcompare kandiroha bach n compariw bin joj ta3 l7ajat 
            //so mani kaykon 3andna 
            else if (text === 'Nom (A-Z)') {
        sorted.sort((a, b) => a.name.localeCompare(b.name));
                }
                 else if (text === 'Nom (Z-A)') {
        sorted.sort((a, b) => b.name.localeCompare(a.name));           
     }
     else if (text === 'Prix croissant'){
        sorted.sort((a, b) => a.price - b.price);           
     }
            else if (text === 'Prix décroissant'){
        sorted.sort((a, b) => b.price - a.price);          
      }
            else if(text === 'Stock'){
        sorted.sort((a, b) => a.quantity - b.quantity);       
         }
             renderKpis(sorted);
             renderPlants(sorted);
        })
    })
}




