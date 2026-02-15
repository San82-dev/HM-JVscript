// escribe tu función acá
function numAsteriscos(array) {
    let contador = 0
    for (let i = 0; i < array.length; i++) {
        for (let j = 0; j < array[i].length; j++) {
            if (array[i][j] === '*') {
                contador++
            }
        }
    }
    return contador
}
// código de prueba
console.log(numAsteriscos([
['*', '', '*'],
['', '*', ''],
['*', '', '*']
]))
// 5