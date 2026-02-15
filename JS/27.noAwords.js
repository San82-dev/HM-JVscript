// escribe tu función acá
function numerosAPalabras(numeros) {
    let numerosEnPalabras = []
    const palabras = ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve"]
    for (let i = 0; i < numeros.length; i++) {
        numerosEnPalabras.push(palabras[numeros[i]])
    }
    return numerosEnPalabras
}
// código de prueba
console.log(numerosAPalabras([0, 1, 2, 3, 4])) // ["cero", "uno","dos", "tres", "cuatro"]
console.log(numerosAPalabras([5, 6, 7, 8, 9])) // ["cinco", "seis","siete", "ocho", "nueve"]