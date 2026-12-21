async function cargarComponente(archivo, destino) {

    const respuesta = await fetch(archivo);

    const contenido = await respuesta.text();

    document.getElementById(destino).innerHTML = contenido;
}

// Esperar a que A-Frame inicialice el escenario

const escena = document.querySelector("a-scene");

async function cargarObjetos() {

    crearCuadricula();
    await cargarComponente("mesa.html", "mobiliario");

    await cargarComponente("caja.html", "sistema");

    await cargarComponente("puerta.html", "acceso");

    configurarPuerta();
    
    await cargarComponente("menu.html", "menu");

}

if (escena.hasLoaded) {

    cargarObjetos();

} else {

    escena.addEventListener("loaded", cargarObjetos);
}