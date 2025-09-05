// 1. Crea una variable para cada operación aritmética
let suma = 10 + 5;
let resta = 10 - 5;
let multiplicacion = 10 * 5;
let division = 10 / 5;
let modulo = 10 % 5;

console.log(suma, resta, multiplicacion, division, modulo);

// 2. Crea una variable para cada tipo de operación de asignación,
//    que haga uso de las variables utilizadas para las operaciones aritméticas

let suma2 = suma;
let resta2 = resta;
let multiplicacion2 = multiplicacion;
let division2 = division;
let modulo2 = modulo;

console.log(suma2, resta2, multiplicacion2, division2, modulo2);

// 3. Imprime 5 comparaciones verdaderas con diferentes operadores de comparación

let comparacion1 = 10 > 5;
let comparacion2 = 10 < 5;
let comparacion3 = 10 >= 5;
let comparacion4 = 10 <= 5;
let comparacion5 = 10 === 5;

console.log(comparacion1, comparacion2, comparacion3, comparacion4, comparacion5);

// 4. Imprime 5 comparaciones falsas con diferentes operadores de comparación

let comparacion6 = 10 < 5;
let comparacion7 = 10 > 5;
let comparacion8 = 10 >= 5;
let comparacion9 = 10 <= 5;
let comparacion10 = 10 === 5;

console.log(comparacion6, comparacion7, comparacion8, comparacion9, comparacion10);

// 5. Utiliza el operador lógico and

let comparacion11 = 10 > 5 && 10 < 5;
console.log(comparacion11);

// 6. Utiliza el operador lógico or

let comparacion12 = 10 > 5 || 10 < 5;
console.log(comparacion12);

// 7. Combina ambos operadores lógicos and y or

let comparacion13 = 10 > 5 && 10 < 5 || 10 > 5;
console.log(comparacion13);

// 8. Añade alguna negación

let comparacion14 = !(10 > 5);
console.log(comparacion14);

// 9. Utiliza el operador ternario

let comparacion15 = 10 > 5 ? "Verdadero" : "Falso";
console.log(comparacion15);

// 10. Combina operadores aritméticos, de comparáción y lógicas

