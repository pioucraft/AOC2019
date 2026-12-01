let input = await Bun.file("input.txt").text();

let sum = 0
for(let i of input.split("\n")) {
    if(i) sum += (Math.floor(parseInt(i) / 3)) - 2
}
console.log(sum)

// Part two

sum = 0
function calculateFuel(i) {
    let fuel = (Math.floor(i / 3)) - 2
    if(fuel > 0) return fuel + calculateFuel(fuel)
    else return 0
}

for(let i of input.split("\n")) {
    if(i) sum += calculateFuel(parseInt(i))
}
console.log(sum)
