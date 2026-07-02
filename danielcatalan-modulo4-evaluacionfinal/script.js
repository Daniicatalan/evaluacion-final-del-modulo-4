// ======================================
// CLASE USUARIOS
// ======================================

class Usuarios {

    constructor() {

        // Arreglo donde se almacenarán los usuarios
        this.usuarios = [];

        // URL del Web Service
        this.url = "https://jsonplaceholder.typicode.com/users";

        // Solicitud HTTP
        const xhr = new XMLHttpRequest();

        xhr.open("GET", this.url, true);

        xhr.onload = () => {

            if (xhr.status === 200) {

                this.usuarios = JSON.parse(xhr.responseText);

                console.log("Usuarios cargados correctamente.");

                console.log(this.usuarios);

            } else {

                console.log("Error al cargar los usuarios.");

            }

        };

        xhr.send();

    }

    // ======================================
    // 1. LISTAR NOMBRES
    // ======================================

    listarNombres() {

        let resultado = "<h3>Lista de Usuarios</h3><ul>";

        this.usuarios.forEach(usuario => {

            resultado += `<li>${usuario.name}</li>`;

        });

        resultado += "</ul>";

        document.getElementById("resultado").innerHTML = resultado;

    }

    // ======================================
    // 2. INFORMACION BASICA
    // ======================================

    informacionBasica() {

        let nombre = prompt("Ingrese el nombre del usuario:");

        const usuario = this.usuarios.find(u =>
            u.name.toLowerCase() === nombre.toLowerCase()
        );

        if (usuario) {

            console.log(usuario.username);

            console.log(usuario.email);

            document.getElementById("resultado").innerHTML = `

                <div class="tarjeta">

                    <h3>${usuario.name}</h3>

                    <p><strong>Username:</strong> ${usuario.username}</p>

                    <p><strong>Email:</strong> ${usuario.email}</p>

                </div>

            `;

        }

        else {

            alert("Usuario no encontrado.");

        }

    }

    // ======================================
    // 3. DIRECCION
    // ======================================

    mostrarDireccion() {

        let nombre = prompt("Ingrese el nombre del usuario:");

        const usuario = this.usuarios.find(u =>
            u.name.toLowerCase() === nombre.toLowerCase()
        );

        if (usuario) {

            console.log(usuario.address);

            document.getElementById("resultado").innerHTML = `

                <div class="tarjeta">

                    <h3>${usuario.name}</h3>

                    <p><strong>Calle:</strong> ${usuario.address.street}</p>

                    <p><strong>Suite:</strong> ${usuario.address.suite}</p>

                    <p><strong>Ciudad:</strong> ${usuario.address.city}</p>

                    <p><strong>Código Postal:</strong> ${usuario.address.zipcode}</p>

                    <p><strong>Latitud:</strong> ${usuario.address.geo.lat}</p>

                    <p><strong>Longitud:</strong> ${usuario.address.geo.lng}</p>

                </div>

            `;

        }

        else {

            alert("Usuario no encontrado.");

        }

    }

    // ======================================
    // 4. INFORMACION AVANZADA
    // ======================================

    informacionAvanzada() {

        let nombre = prompt("Ingrese el nombre del usuario:");

        const usuario = this.usuarios.find(u =>
            u.name.toLowerCase() === nombre.toLowerCase()
        );

        if (usuario) {

            console.log(usuario.phone);

            console.log(usuario.website);

            console.log(usuario.company);

            document.getElementById("resultado").innerHTML = `

                <div class="tarjeta">

                    <h3>${usuario.name}</h3>

                    <p><strong>Teléfono:</strong> ${usuario.phone}</p>

                    <p><strong>Sitio Web:</strong> ${usuario.website}</p>

                    <p><strong>Empresa:</strong> ${usuario.company.name}</p>

                    <p><strong>Catch Phrase:</strong> ${usuario.company.catchPhrase}</p>

                    <p><strong>BS:</strong> ${usuario.company.bs}</p>

                </div>

            `;

        }

        else {

            alert("Usuario no encontrado.");

        }

    }

    // ======================================
    // 5. LISTAR COMPAÑIAS
    // ======================================

    listarCompanias() {

        let resultado = "<h3>Compañías</h3><ul>";

        this.usuarios.forEach(usuario => {

            resultado += `

                <li>

                    <strong>${usuario.company.name}</strong>

                    <br>

                    ${usuario.company.catchPhrase}

                </li>

                <br>

            `;

        });

        resultado += "</ul>";

        document.getElementById("resultado").innerHTML = resultado;

    }

    // ======================================
    // 6. ORDENAR NOMBRES
    // ======================================

    ordenarNombres() {

        const ordenados = [...this.usuarios];

        ordenados.sort((a, b) => {

            return a.name.localeCompare(b.name);

        });

        let resultado = "<h3>Usuarios Ordenados</h3><ul>";

        ordenados.forEach(usuario => {

            resultado += `<li>${usuario.name}</li>`;

        });

        resultado += "</ul>";

        document.getElementById("resultado").innerHTML = resultado;

    }

}

// ======================================
// CREAR OBJETO
// ======================================

const sistema = new Usuarios();


// ======================================
// BOTONES
// ======================================

document.getElementById("btnNombres").addEventListener("click", () => {

    sistema.listarNombres();

});

document.getElementById("btnBasica").addEventListener("click", () => {

    sistema.informacionBasica();

});

document.getElementById("btnDireccion").addEventListener("click", () => {

    sistema.mostrarDireccion();

});

document.getElementById("btnAvanzada").addEventListener("click", () => {

    sistema.informacionAvanzada();

});

document.getElementById("btnCompanias").addEventListener("click", () => {

    sistema.listarCompanias();

});

document.getElementById("btnOrdenados").addEventListener("click", () => {

    sistema.ordenarNombres();

});