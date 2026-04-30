const prompt = require(`prompt-sync`)();

let numberOfPeople = parseInt(prompt("Enter number of people: "));
let pizzaType = prompt("Enter pizza type (Sapa Size, Small Money Size, Big Boys Size, Odogwu Size): ");

let slicesPerBox;
let pricePerBox;

switch (pizzaType) {
    case "Sapa Size":
        slicesPerBox = 4;
        pricePerBox = 2000;
        break;

    case "Small Money Size":
        slicesPerBox = 6;
        pricePerBox = 2400;
        break;

    case "Big Boys Size":
        slicesPerBox = 8;
        pricePerBox = 3000;
        break;

    case "Odogwu Size":
        slicesPerBox = 12;
        pricePerBox = 4200;
        break;

    default:
        console.log("Invalid pizza type");
}

if (slicesPerBox && pricePerBox) {

    let numberOfBoxes;

    if (numberOfPeople % slicesPerBox === 0) {
        numberOfBoxes = numberOfPeople / slicesPerBox;
    } 
    
    else {
        numberOfBoxes = Math.floor(numberOfPeople / slicesPerBox) + 1;
    }

    let totalSlices = numberOfBoxes * slicesPerBox;
    let leftoverSlices = totalSlices - numberOfPeople;
    let totalPrice = numberOfBoxes * pricePerBox;

    console.log("Number of boxes = " + numberOfBoxes + " boxes");
    console.log("Leftover slices = " + leftoverSlices + " slices");
    console.log("Total price = " + totalPrice);
    console.log("Thanks for your patronage");
   
}

