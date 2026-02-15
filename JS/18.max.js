// escribe tu función acá
function max(numeros) {
    if (numeros.length === 0) {
        return null
    }
    let numeroMaximo = numeros[0]
    for (let i = 1; i < numeros.length; i++) {
        if (numeros[i] > numeroMaximo) {
            numeroMaximo = numeros[i]
        }
    }
    return numeroMaximo
}
// código de prueba
console.log(max([3, 9, 6])) // 9
console.log(max([67, 35, 54, 26])) // 67
console.log(max([5, 9, 2, 4, 5, 7])) // 9