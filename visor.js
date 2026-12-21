function actualizarVista() {

    const caja = document.getElementById("sistema");

    const giro = document.getElementById("giro").value;
    const zoom = document.getElementById("zoom").value;

    caja.setAttribute("rotation", {
        x: 0,
        y: Number(giro),
        z: 0
    });

    caja.setAttribute("scale", {
        x: Number(zoom),
        y: Number(zoom),
        z: Number(zoom)
    });
}

function restablecerVista() {

    document.getElementById("giro").value = 0;
    document.getElementById("zoom").value = 1;

    actualizarVista();
}