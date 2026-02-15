// escribe la función bmi acá
function bmi(peso, altura) {
    const indice = peso / (altura * altura)
    if (indice < 18.5) {
        return "Bajo de peso"
    } else if (indice >= 18.5 && indice < 25) {
        return "Normal"
    } else {
        return "Sobrepeso"
    }
}
// código de prueba
console.log(bmi(65, 1.8)) // "Normal"
console.log(bmi(72, 1.6)) // "Sobrepeso"
console.log(bmi(52, 1.75)) // "Bajo de peso"
console.log(bmi(135, 1.7)) // "Obeso"