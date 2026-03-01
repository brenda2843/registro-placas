let vehiculos = [];

function registrar(){

    let placa = document.getElementById("placa").value.toUpperCase();
    let tipo = document.getElementById("tipo").value;
    let marca = document.getElementById("marca").value;
    let modelo = document.getElementById("modelo").value;

    if(placa == "" || tipo == "" || marca == "" || modelo == ""){
        alert("Complete todos los campos");
        return;
    }

    // VALIDAR QUE NO SE REPITA
    let existe = vehiculos.find(v => v.placa === placa);

    if(existe){
        alert("Esta placa ya está registrada");
        return;
    }

    let vehiculo = {
        placa,
        tipo,
        marca,
        modelo
    };

    vehiculos.push(vehiculo);

    mostrar();

    limpiar();
}

function mostrar(){

    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    vehiculos.forEach((v, index) => {

        lista.innerHTML += `
        <div class="item">

        <strong>Placa:</strong> ${v.placa}<br>
        <strong>Tipo:</strong> ${v.tipo}<br>
        <strong>Marca:</strong> ${v.marca}<br>
        <strong>Modelo:</strong> ${v.modelo}<br>

        <button class="eliminar" onclick="eliminar(${index})">
        Eliminar
        </button>

        </div>
        `;

    });

}

function eliminar(index){

    vehiculos.splice(index, 1);

    mostrar();

}

function limpiar(){

    document.getElementById("placa").value = "";
    document.getElementById("tipo").value = "";
    document.getElementById("marca").value = "";
    document.getElementById("modelo").value = "";

}

