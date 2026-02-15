// escribe tu respuesta acá
function imprimirArreglo(...elementos) {
    for (let i = 0; i < elementos.length; i++) {
        console.log(elementos[i])
    }
}
// código de prueba
console.log(imprimirArreglo(1, "Hola", 2, "Mundo"))
// 1
// Hola
// 2
// Mundo