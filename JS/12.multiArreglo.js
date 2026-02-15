// escribe tu respuesta acá
function multiplicarArreglo(arreglo) {
    let multi = 1
    for (let i = 0; i < arreglo.length; i++) {
        multi *= arreglo[i]
    }
    return multi
}
// código de prueba
console.log(multiplicarArreglo([4, 1, 2, 3])) // 24
console.log(multiplicarArreglo([1, 2, 3, 4, 5, 6, 7, 8])) // 40320
console.log(multiplicarArreglo([])) // 1