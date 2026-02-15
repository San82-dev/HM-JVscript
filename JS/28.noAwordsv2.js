// escribe tu función acá
function palabrasANumeros(palabras) {
    let palabrasEnNumeros = []
    const numeros = ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve"]
    for (let i = 0; i < palabras.length; i++) {
        let indice = numeros.indexOf(palabras[i])
        if (indice !== -1) {
            palabrasEnNumeros.push(indice)
        } else {
            palabrasEnNumeros.push(-1)
        }
    }
    return palabrasEnNumeros
}
// código de prueba
console.log(palabrasANumeros(["cero", "uno", "dos", "tres", "what?", "cuatro"])) // [0, 1, 2, 3, -1, 4]
console.log(palabrasANumeros(["cinco", "seis", "siete", "ocho", "nueve"])) // [5, 6, 7, 8, 9]