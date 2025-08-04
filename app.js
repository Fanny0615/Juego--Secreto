let numeroSecreto=0;
let intentos=0;
let listaDeNumerosSorteados=[];
let numeroMaximo=10;


function asignarTextoElemento(elemento, texto) {
    let elementoHTML= document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}


function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById(`valorUsuario`).value);
    
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento("p",`¡Felicidades! Adivinaste el número secreto en ${intentos} ${(intentos===1) ? "vez" : "veces"}!`);
        document.getElementById("reiniciar").removeAttribute("disabled");
    }else {
        // Si el número es incorrecto, mostrar un mensaje indicando si es mayor o menor
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento("p", "El número secreto es menor");
        }else {
            asignarTextoElemento("p", "El número secreto es mayor");
        }
        intentos++;
        limpiarCajaTexto();
    }
    return;
}

function limpiarCajaTexto() {
    document.querySelector('#valorUsuario').value = '';
}
function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
    // si el numero generado esta en la lista de numeros sorteados, volver a generar
    console.log(numeroGenerado);
    console.log(listaDeNumerosSorteados);
    // si ya ya sortemos todos los numeros
    if (listaDeNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento("p", "Ya no hay más números por sortear");
    }else{
        if(listaDeNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto(); // Recursivamente llamar a la función hasta obtener un número no repetido
        } else {
            listaDeNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }

}
function condicionesIniciales(){
    asignarTextoElemento("h1", "Juego del número Secreto");
    asignarTextoElemento("p", `Adivina un número entre 1 y ${numeroMaximo}`);
    numeroSecreto= generarNumeroSecreto();
    intentos=1;
    console.log(numeroSecreto);

}

function reiniciarJuego() {
    // limpiar la caja de texto
    limpiarCajaTexto();
    // indicar mensaje de intervalos de numeros
    // generar un nuevo numero secreto
    // deshabilitar el boton reiniciar
    // inicializar el numero de intentos
    condicionesIniciales();
    // deshabilitar el boton de nuevo juego
    document.querySelector(`#reiniciar`).setAttribute("disabled", "true");
    // porque no se puede reiniciar cuando ya se ha ganado
}

condicionesIniciales();