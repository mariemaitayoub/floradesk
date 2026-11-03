export function renderPlants(list) {
    const grid = document.getElementById("plants-grid");
        grid.innerHTML = "";
    list.forEach(p => {

        grid.innerHTML += `
        <article class="bg-white border rounded-xl p-4 flex flex-col gap-3" data-id="${p.id}">
        <img src="${p.image}" alt="${p.name}" class="w-full h-44 object-cover rounded-lg">

        <div class="flex justify-between items-center text-xs">

          <span class="bg-gray-100 px-2 py-1 rounded">${p.category}</span>
              ${p.quantity <= 5 ? '<span class="bg-red-600 text-white px-2 py-1 rounded">Stock critique</span>' : ''}
    
         </div>

        <div>
          <h3  class="name font-bold text-lg">${p.name}</h3>
          <p class="text-xs text-gray-500">${p.scientificName}</p>
        </div>

        <p class="text-sm">Exposition : ${p.exposition}</p>

                <div class="flex justify-between font-bold">
          <span class="${p.quantity <= 5 ? 'text-red-600' : 'text-slate-700'}">Stock : ${p.quantity}</span>
          <span class="text-[#234231]">${p.price} DH</span>
        </div>

        <div class="flex gap-2">
          <button data-id="${p.id}" class="edit-btn flex-1 border py-2 rounded-lg text-sm">Modifier</button>
          <button  class="flex-1 bg-red-100 text-red-700 py-2 rounded-lg text-sm">Supprimer</button>
        </div>
      </article>
    `;

    });
}








//  <h2 class="text-lg font-bold mb-4">Inventaire des plantes</h2>



//                 <div id="plants-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

//                     <article class="bg-white border rounded-xl p-4 flex flex-col gap-3">
//                         <img src="" alt="" class="w-full h-44 object-cover rounded-lg">

//                         <div class="flex justify-between items-center text-xs">
//                             <span class="bg-gray-100 px-2 py-1 rounded">Intérieur</span>
//                             <span class="bg-red-600 text-white px-2 py-1 rounded">Stock critique</span>
//                         </div>

//                         <div>
//                             <h3 class="font-bold text-lg">Monstera Deliciosa</h3>
//                             <p class="text-xs text-gray-500">Monstera deliciosa</p>
//                         </div>

//                         <p class="text-sm">Exposition : Mi-ombre</p>

//                         <div class="flex justify-between font-bold">
//                             <span class="text-red-600">Stock : 4</span>
//                             <span class="text-[#234231]">120 DH</span>
//                         </div>

//                         <div class="flex gap-2">
//                             <button class="flex-1 border py-2 rounded-lg text-sm">Modifier</button>
//                             <button class="flex-1 bg-red-100 text-red-700 py-2 rounded-lg text-sm">Supprimer</button>
//                         </div>
//                     </article>

//                 </div>