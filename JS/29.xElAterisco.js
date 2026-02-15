// escribe tu función acá
function numAsteriscos(array) {
    let contador = 0
    for (let i = 0; i < array.length; i++) {
        if (array[i] === '*') {
            contador++
        }
    }
    return contador
}
// código de prueba
console.log(numAsteriscos(['', '*', '', '*'])) // 2
console.log(numAsteriscos(['*', '*', '*'])) // 3
console.log(numAsteriscos([])) // 0