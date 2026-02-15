// escribe tu función acá
function posiciones(numeros) {
    let numerosPosiciones = []
    for (let i = 0; i < numeros.length; i++) {
        if (i % 2 === 0) {
            numerosPosiciones.push(numeros[i])
        }
    }
    return numerosPosiciones
}
// código de prueba
console.log(posiciones([1, 2, 3, 4, 5, 6])) // [1, 3, 5]
console.log(posiciones([])) // []