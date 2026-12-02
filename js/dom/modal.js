import { renderKpis } from "./renderKpis.js";
import { renderPlants } from "./renderPlants.js";

export function setupModal(list) { 
    //slectit dakchi btnonat  
    // hadi hiya li kat hider lina 
    const modal = document.querySelector(".modal-edit");
    //hadi mani kanclickiw 3la modal kat kat7iyad hidden bach tban lina form 
    const btn = document.getElementById("btn-add");
//cls bach  tzid lina hidden 
    const closeBtn = document.getElementById("close-modal");
    // had save hiya likatdir lina save l dik form o katpushiha f list 
    const saveBtn = document.getElementById("save-btn");
    //hadi katkhalina n affichiw dik modal 
btn.addEventListener('click',()=>{
    modal.classList.remove("hidden");
});
// hadi katkhalina n hidiw dik modal 
closeBtn.addEventListener("click",()=>{
    modal.classList.add("hidden");
});
//hna fach kan diro save l dik form so katb9a   
saveBtn.addEventListener("click",()=>{
    //hado kamlin dart lihom select bach nrecupiri les valeur bach ila dart enrgistrer iban lina values 
const name = document.getElementById("plant-name").value;
const quantity = Number(document.getElementById("plant-quantity").value);
const price = Number(document.getElementById("plant-price").value);
const category = document.getElementById("plant-category").value

list.unshift({
    name : name ,
    scientificName : '',
    category  : category,
     exposition: "Plein soleil",
      quantity: quantity,
      price: price,
      image: ""
});
document.getElementById('plant-form').reset();
modal.classList.add('hidden');
renderKpis(list);
renderPlants(list);
})

}



