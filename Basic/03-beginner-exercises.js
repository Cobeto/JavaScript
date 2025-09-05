// 1. Escribe un comentario en una línea

//hola mundo

// 2. Escribe un comentario en varias líneas

/*hola
mundo
*/

// 3. Declara variables con valores asociados a todos los datos de tipo primitivos

let nombre = "Juan";
let edad = 20;
let esMayorDeEdad = true;
let fechaNacimiento = new Date(1990, 1, 1);
let precio = 10.5;

// 4. Imprime por consola el valor de todas las variables

console.log(nombre, edad, esMayorDeEdad, fechaNacimiento, precio);

// 5. Imprime por consola el tipo de todas las variables

console.log(typeof nombre, typeof edad, typeof esMayorDeEdad, typeof fechaNacimiento, typeof precio);

// 6. A continuación, modifica los valores de las variables por otros del mismo tipo

nombre = "Pedro";
edad = 25;
esMayorDeEdad = false;
fechaNacimiento = new Date(1995, 2, 1);
precio = 15.5;

// 7. A continuación, modifica los valores de las variables por otros de distinto tipo

nombre = "Jeremy";
edad = 21;
esMayorDeEdad = false;
fechaNacimiento = new Date(2005, 1, 1);
precio = 10.7;

// 8. Declara constantes con valores asociados a todos los tipos de datos primitivos
const nombre1 = "Juan";
const edad1 = 20;
const esMayorDeEdad1 = true;
const fechaNacimiento1 = new Date(1990, 1, 1);
const precio1 = 10.5;

console.log(nombre1, edad1, esMayorDeEdad1, fechaNacimiento1, precio1);

// 9. A continuación, modifica los valores de las constantes
/*nombre1 = "Pedro";
edad1 = 25;
esMayorDeEdad1 = false;
fechaNacimiento1 = new Date(1995, 2, 1);
precio1 = 15.5;
*/
// 10. Comenta las líneas que produzcan algún tipo de error al ejecutarse