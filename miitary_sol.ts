const g: string = readline();
const a: number = parseInt(readline());

if (g === "M" && a >= 18 && a <= 35) {
    console.log("May go to the military");
} else if (g === "M" && a > 35) {
    console.log("Was already in the military");
} else {
    console.log("Can't go to the military");
}
