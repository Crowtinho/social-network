document.addEventListener("DOMContentLoaded", () => {
    const path = window.location.pathname;

    if (path.includes("prueba.html")) {
        configurarPublicacion();
    }
});

let idCounter = 0;


function configurarPublicacion() {
    idCounter++;
    // id+=1
    const titulo = document.getElementById("titulo");
    const desc = document.getElementById("descripcion");

    const publicar = document.getElementById("botonPublicar");

    publicar.addEventListener('click', function () {
        alert("nueva publicación")
    
        const nueva = document.createElement("div");
        nueva.className = "col-md-4 mb-4";
        // nueva.id = "item";
        nueva.innerHTML = `
            <div class="mx-4 mt-4">
                <div class="card" style="width: 18rem;">
                    <div class="card m-3">
                        <img src="${document.getElementById("preview").src}" class="card-img-top" alt="Vista previa">
                        <!-- más contenido -->
                    </div>
                    <div class="card-body">
                        <h5 class="card-title">${titulo.value}</h5>
                        <p class="card-text">${desc.value}</p>
                        <button id="btn-${idCounter}" class="btn btn-primary">👍 </button>
                    </div>
                </div>
            </div>
        `;

        // Añadir el nuevo elemento al DOM (por ejemplo dentro de una lista con id="listaPublicaciones")
        document.getElementById("items").appendChild(nueva);
    });
}

function previewImage(event) {
    const input = event.target;
    const preview = document.getElementById('preview');

    if (input.files && input.files[0]) {
        const reader = new FileReader();

        reader.onload = function (e) {
            preview.src = e.target.result;
            preview.style.display = 'block';
        };

        reader.readAsDataURL(input.files[0]);
    }
}

