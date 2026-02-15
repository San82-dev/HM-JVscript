// escribe tu función acá
function password(cadena) {
    let caracteres = cadena.split("")
    let caracteresModificados = caracteres.map(caracter => {
        if (caracter === "a") {
            return "4"
        }
        else if (caracter === "e") {
            return "3"
        }
        else if (caracter === "i") {
            return "1"
        }
        else if (caracter === "o") {
            return "0"
        }   
        else {
            return caracter
        }
    })
    return caracteresModificados.join("")
}
// código de prueba
console.log(password("hola")) // "h0l4"
console.log(password("esta es una prueba")) // "3st43sun4pru3b4"
console.log(password("")) // ""