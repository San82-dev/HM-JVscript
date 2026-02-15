// escribe tu función acá
function transcribir(cadena) {
    let nuevaCadena = ""
    for (let i = 0; i < cadena.length; i++) {
        if (cadena[i] === "A") {    
            nuevaCadena += "U"
        } else if (cadena[i] === "C") {
            nuevaCadena += "G"
        } else if (cadena[i] === "G") {
            nuevaCadena += "C"
        } else if (cadena[i] === "T") {
            nuevaCadena += "A"
        }   
    }
    return nuevaCadena
}
// código de prueba
console.log(transcribir("ACGT")) // "UGCA"
console.log(transcribir("ACGTGGTCTTAA")) // "UGCACCAGAAUU"