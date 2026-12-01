export function renderKpis(list) {
    let totalQuantite = 0
    let totaleValue = 0

    list.forEach(p => {
        totalQuantite += p.quantity;
        totaleValue += p.price * p.quantity;
    });
    document.getElementById("kpi-references").textContent = list.length;
    document.getElementById("kpi-quantity").textContent = totalQuantite;
    document.getElementById("kpi-value").textContent = `${totaleValue} DH`;
}
