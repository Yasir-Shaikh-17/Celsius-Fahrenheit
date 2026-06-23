alert("Convert Celsius To Fahrenheit")

let cel1 = Number(prompt("Enter Celsius: "))
let fer1 = (cel1 * (9 / 5)) + 32

alert("Fahrenheit: " + Math.round(fer1) + "°F")

alert("Convert Fahrenheit To Celsius")

const fer2 = Number(prompt("Enter Celsius: "))
const cel2 = (fer2 - 32) * (5 / 9)

alert("Celsius: " + Math.round(cel2) + "°C")