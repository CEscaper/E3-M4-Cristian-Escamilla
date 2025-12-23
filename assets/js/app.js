// Referencia a la imagen principal que se mostrará en grande
const imagenPrincipal = document.getElementById("imagen-principal");

// Colección de todas las miniaturas clickeables
const thumbnails = document.querySelectorAll(".thumbnail");

// Contenedor de la imagen principal (usado para agregar el pie de foto)
const contenedorPrincipal = document.getElementById("imagen-principal-container");

// Logs de depuración para verificar que los elementos existen
console.log(imagenPrincipal);
console.log(thumbnails);

// Recorre cada miniatura
thumbnails.forEach((thumbnail) => {

    // Escucha el evento click en cada miniatura
    thumbnail.addEventListener("click", (event) => {

        // Obtiene la URL y el texto alternativo de la miniatura clickeada
        const nuevaUrl = event.currentTarget.src;
        const nuevoTexto = event.currentTarget.alt;

        // Actualiza la imagen principal con la miniatura seleccionada
        imagenPrincipal.src = nuevaUrl;
        imagenPrincipal.alt = nuevoTexto;

        // Busca el pie de foto existente
        let pie = document.getElementById("pie-de-foto");

        // Si no existe, lo crea y lo agrega al contenedor
        if (!pie) {
            pie = document.createElement("p");
            pie.id = "pie-de-foto";
            contenedorPrincipal.appendChild(pie);
        }

        // Actualiza el texto del pie de foto
        pie.textContent = nuevoTexto;
    });
});