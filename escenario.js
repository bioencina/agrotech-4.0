
function crearCuadricula() {

    const escena = document.querySelector("a-scene");

    for (let i = -5; i <= 5; i += 0.5) {

        const lineaX = document.createElement("a-entity");

        lineaX.setAttribute("line", {
            start: `${i} 0.002 -5`,
            end: `${i} 0.002 5`,
            color: "#41606C"
        });

        escena.appendChild(lineaX);

        const lineaZ = document.createElement("a-entity");

        lineaZ.setAttribute("line", {
            start: `-5 0.002 ${i}`,
            end: `5 0.002 ${i}`,
            color: "#41606C"
        });

        escena.appendChild(lineaZ);
    }
}
