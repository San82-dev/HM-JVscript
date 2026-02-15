// escribe tu función acá
function empiezanConA(palabras) {
    let palabrasConA = []
    for (let i = 0; i < palabras.length; i++) {
        if (palabras[i].startsWith("a") || palabras[i].startsWith("A")) {
            palabrasConA.push(palabras[i])
        }
    }
    return palabrasConA
}
// código de prueba
console.log(empiezanConA(["beta", "alfa", "Arbol", "gama"])) //["alfa", "Arbol"]
console.log(empiezanConA(["beta", "delta", "gama"])) // []
console.log(empiezanConA([])) // []