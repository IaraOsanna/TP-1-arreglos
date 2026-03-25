let colores = ["Azul", "Verde", "Rojo", "Turquesa", "Marron"]
console.log = colores
console.log = colores[0]
console.log = colores[4]
console.log = colores.length
colores.push("Blanco")
console.log = colores

colores.unshift("Amarillo")
console.log = colores

colores.pop()
console.log = colores

colores.shift()
console.log = colores

colores[1] = "Negro"

for (let i = 0; i < colores.length; i++) {
    console.log = colores[i]
    
}

let color =  prompt("Ingresa un color")

let NuevosColores = []
NuevosColores.push(color)


