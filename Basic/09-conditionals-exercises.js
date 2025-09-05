// if/else/else if/ternaria

// 1. Imprime por consola tu nombre si una variable toma su valor

let nombre = "Juan";

if (nombre === "Juan") {
    console.log(nombre);
}


// 2. Imprime por consola un mensaje si el usuario y contraseña concide con unos establecidos

let usuario = "Juan";
let contraseña = "1234";

if (usuario === "Juan" && contraseña === "1234") {
    console.log("Usuario y contraseña correctos");
} else {
    console.log("Usuario y contraseña incorrectos");
}

// 3. Verifica si un número es positivo, negativo o cero e imprime un mensaje

let numero = 10;

switch (true) {
    case numero > 0:
        console.log("El número es positivo");
        break;
    case numero < 0:
        console.log("El número es negativo");
        break;
    default:
        console.log("El número es cero");
        break;
}

// 4. Verifica si una persona puede votar o no (mayor o igual a 18) e indica cuántos años le faltan

let edad = 10;

if (edad >= 18) {
    console.log("Puedes votar");
} else {
    let añosFaltantes = 18 - edad;
    console.log(`No puedes votar. Te faltan ${añosFaltantes} años`);
}


// 5. Usa el operador ternario para asignar el valor "adulto" o "menor" a una variable
//    dependiendo de la edad

let edad2 = 17;

let resultado = edad2 >= 18 ? "adulto" : "menor";
console.log(resultado);


// 6. Muestra en que estación del año nos encontramos dependiendo del valor de una variable "mes"

let mes = "diciembre";

switch (mes) {
    case "enero":
        console.log("Estamos en verano");
        break;
    case "febrero":
        console.log("Estamos en verano");
        break;
    case "marzo":
        console.log("Estamos en otoño");
        break;
    case "abril":
        console.log("Estamos en otoño");
        break;
        case "mayo":
        console.log("Estamos en otoño");
        break;
    case "junio":
        console.log("Estamos en invierno");
        break;
    case "julio":
        console.log("Estamos en invierno");
        break;
    case "agosto":
        console.log("Estamos en invierno");
        break;
    case "septiembre":
        console.log("Estamos en primavera");
        break;
    case "octubre":
        console.log("Estamos en primavera");
        break;
    case "noviembre":
        console.log("Estamos en primavera");
        break;
    case "diciembre":
        console.log("Estamos en verano");
        break;
    default:
        console.log("Mes inválido");
        break;
}

// 7. Muestra el número de días que tiene un mes dependiendo de la variable del ejercicio anterior
// switch
let mes2 = "diciembre";

switch (mes2) {
    case "enero":
        console.log("Enero tiene 31 días");
        break;

    case "febrero":
        console.log("Febrero tiene 28 días");
        break;
    case "marzo":
        console.log("Marzo tiene 31 días");
        break;
    case "abril":
        console.log("Abril tiene 30 días");
        break;
    case "mayo":
        console.log("Mayo tiene 31 días");
        break;
    case "junio":
        console.log("Junio tiene 30 días");
        break;
    case "julio":
        console.log("Julio tiene 31 días");
        break;
    case "agosto":
        console.log("Agosto tiene 31 días");
        break;
    case "septiembre":
        console.log("Septiembre tiene 30 días");
        break;
    case "octubre":
        console.log("Octubre tiene 31 días");
        break;
    case "noviembre":
        console.log("Noviembre tiene 30 días");
        break;
    case "diciembre":
        console.log("Diciembre tiene 31 días");
        break;
    default:
        console.log("Mes inválido");
        break;
}

// 8. Usa un switch para imprimir un mensaje de saludo diferente dependiendo del idioma

let idioma = "aleman";

switch (idioma) {
    case "español":
        console.log("Hola");
        break;
    case "inglés":
        console.log("Hello");
        break;
    case "frances":
        console.log("Bonjour");
        break;
    case "aleman":
        console.log("Hallo");
        break;
    case "italiano":
        console.log("Ciao");
        break;
}

// 9. Usa un switch para hacer de nuevo el ejercicio 6


// 10. Usa un switch para hacer de nuevo el ejercicio 7