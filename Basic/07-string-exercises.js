// 1. Concatena dos cadenas de texto
let cadena1 = "Hola";
let cadena2 = "Mundo";
let cadena3 = cadena1 + cadena2;
console.log(cadena3);

// 2. Muestra la longitud de una cadena de texto
let cadena4 = "Hola Mundo";
console.log(cadena4.length);

// 3. Muestra el primer y último carácter de un string
let cadena5 = "Hola Mundo";
console.log(cadena5[0]);
console.log(cadena5[9]);

// 4. Convierte a mayúsculas y minúsculas un string
let cadena6 = "Hola Mundo";
console.log(cadena6.toUpperCase());
console.log(cadena6.toLowerCase());

// 5. Crea una cadena de texto en varias líneas
let cadena7 =`Hola 
Mundo`;
console.log(cadena7);

// 6. Interpola el valor de una variable en un string
let cadena9 = "Cabros";
let cadena8 = `Hola ${cadena9}`;
console.log(cadena8);
// 7. Reemplaza todos los espacios en blanco de un string por guiones
let cadena10 = "Hola Mundo";
console.log(cadena10.replace(/ /g, "-"));
// 8. Comprueba si una cadena de texto contiene una palabra concreta
let cadena11 = "Hola Mundo";
console.log(cadena11.includes("Mundo"));
// 9. Comprueba si dos strings son iguales
let cadena12 = "Hola Mundo";
let cadena13 = "Hola Mundo";
console.log(cadena12 === cadena13);
// 10. Comprueba si dos strings tienen la misma longitud
let cadena14 = "Hola Mundo";
let cadena15 = "Hola Mundo";
console.log(cadena14.length === cadena15.length);

