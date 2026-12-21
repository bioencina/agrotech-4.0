function configurarPuerta() {

    console.log("Configurando puerta");

    const puerta = document.getElementById("puerta");
    const bisagra = document.getElementById("bisagra");

    let abierta = false;

    puerta.addEventListener("click", function () {

        console.log("Clic detectado");

        if (abierta == false) {

            console.log("Abriendo puerta");

            bisagra.emit("abrir");

            abierta = true;

        } else {

            console.log("Cerrando puerta");

            bisagra.emit("cerrar");

            abierta = false;
        }
    });
}