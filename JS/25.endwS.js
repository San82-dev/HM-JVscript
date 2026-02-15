// escribe tu función acá
function terminanConS(palabras) {
    let palabrasConS = []
    for (let i = 0; i < palabras.length; i++) {
        if (palabras[i].endsWith("s")) {
            palabrasConS.push(palabras[i])
        }
    }
    return palabrasConS
}
// código de prueba
console.log(terminanConS(["pruebas", "arroz", "árbol", "tokens"])) //["pruebas", "tokens"]
console.log(terminanConS(["beta", "delta", "gama"])) // []
console.log(terminanConS([])) // []