// escribe tu función acá
function capitalizar(cadena) {
    if (cadena.length === 0) {
        return '""'
    }
    let primeraLetra = cadena[0].toUpperCase()
    let restoCadena = cadena.slice(1)
    return primeraLetra + restoCadena
}
// código de prueba
console.log(capitalizar("pedro")) // "Pedro"
console.log(capitalizar("hola mundo")) // "Hola mundo"
console.log(capitalizar("")) // ""