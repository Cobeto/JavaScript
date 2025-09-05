// 1. Crea un array que almacene cinco animales
let animales = ["perro", "gato", "pez", "pajaro", "serpiente"];
console.log(animales);

// 2. Añade dos más. Uno al principio y otro al final
animales.unshift("conejo");
animales.push("tortuga");
console.log(animales);

// 3. Elimina el que se encuentra en tercera posición
animales.splice(2, 1);
console.log(animales);

// 4. Crea un set que almacene cinco libros
let libros = new Set(["libro1", "libro2", "libro3", "libro4", "libro5"]);
console.log(libros);

// 5. Añade dos más. Uno de ellos repetido
libros.add("libro6");
libros.add("libro7");
console.log(libros);

// 6. Elimina uno concreto a tu elección
libros.delete("libro3");
console.log(libros);

// 7. Crea un mapa que asocie el número del mes a su nombre
let meses = new Map([[1, "enero"], [2, "febrero"], [3, "marzo"], [4, "abril"], [5, "mayo"], [6, "junio"], [7, "julio"], [8, "agosto"], [9, "septiembre"], [10, "octubre"], [11, "noviembre"], [12, "diciembre"]]);
console.log(meses);

//Elimina el mes de mayo

//meses.delete(5);

// 8. Comprueba si el mes número 5 existe en el map e imprime su valor
if (meses.has(5)) {
    console.log("El mes número 5 existe y es:", meses.get(5));
} else {
    console.log("El mes número 5 no existe en el mapa");
}


// 9. Añade al mapa una clave con un array que almacene los meses de verano
meses.set(13, ["junio", "julio", "agosto"]);
console.log(meses);

// 10. Crea un Array, transfórmalo a un Set y almacénalo en un Map
let array = [1, 2, 3, 4, 5];
let set = new Set(array);
let map = new Map([[1, 2], [3, 4], [5, 6]]);
console.log(array, set, map);
