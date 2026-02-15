// escribe tu función acá
function capitalizar(cadena) {
    if (cadena.length === 0) {
        return '""'
    }
    let palabras = cadena.split(" ")
    let palabrasCapitalizadas = palabras.map(palabra => {
        let primeraLetra = palabra[0].toUpperCase()
        let restoPalabra = palabra.slice(1)
        return primeraLetra + restoPalabra
    }
    )
    return palabrasCapitalizadas.join(" ")
}
// código de prueba
console.log(capitalizar("hola mundo")) // "Hola Mundo"
console.log(capitalizar("make it real")) // "Make It Real"
console.log(capitalizar("")) // ""