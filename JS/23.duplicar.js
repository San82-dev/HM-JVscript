// escribe tu función acá
function duplicar(numeros) {
    let numerosDuplicados = []
    for (let i = 0; i < numeros.length; i++) {
        numerosDuplicados.push(numeros[i] * 2)
    }
    return numerosDuplicados
}
// código de prueba
console.log(duplicar([1, 2, 3])) // [2, 4, 6]
console.log(duplicar([])) // []