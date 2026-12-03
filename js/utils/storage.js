export function savePlants(list) {
  localStorage.setItem("plants", JSON.stringify(list));
}

export function loadPlants() {
  return JSON.parse(localStorage.getItem("plants"));
}