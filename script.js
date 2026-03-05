do {
    var banan = +prompt("Enter number:")
} while (isNaN(banan));

if (banan == 1) {
    console.log(banan + " banana");

} else if (banan > 1) {
    console.log(banan + " banans");
}




do {
    var num = +prompt("Enter number:")
    var sum = 0
} while (isNaN(num));
for (let i = 2; i <= num; i += 2) {
    sum += i
}
console.log("Sum of even number: ", sum);


let number = +prompt("Enter number:")
let degree = +prompt("Enter degree:")
let result = 1

for (let i = 0; i < degree; i++) {
    result = result * number
}
alert("Result of manipulation: " + result)

