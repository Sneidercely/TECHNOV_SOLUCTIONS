document.addEventListener("DOMContentLoaded", () => {
    fetch("assets/data/service.json")
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById("servicioTable");
            data.forEach(item => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${item.marca}</td>
                    <td>${item.descripcion}</td>
                    <td>${item.st}</td>
                    <td>$${item.precio.toLocaleString("es-CO")}</td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => console.error("Error cargando JSON:", error));
});
