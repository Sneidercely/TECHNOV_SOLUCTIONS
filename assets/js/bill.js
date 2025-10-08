document.addEventListener("DOMContentLoaded", () => {
    fetch("assets/data/bill.json")
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById("facturaTable");
            data.forEach(item => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${item.cliente}</td>
                    <td>${item.servicio}</td>
                    <td>${item.direccion}</td>
                    <td>${item.ciudad}</td>
                    <td>$${item.factura.toLocaleString("es-CO")}</td>
                    <td>
                        <input type="checkbox" ${item.enviado ? "checked" : ""} disabled>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error cargando JSON:", error));
});
