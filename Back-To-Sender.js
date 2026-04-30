function calculateWage(successfulDeliveries) {
    let rate;

    if (successfulDeliveries < 50) {
        rate = 160;
    } else if (successfulDeliveries < 60) {
        rate = 200;
    } else if (successfulDeliveries < 70) {
        rate = 250;
    } else {
        rate = 500;
    }

    return (successfulDeliveries * rate) + 5000;
}


console.log("Test 1 (25 deliveries): ", calculateWage(25)); 


console.log("Test 2 (55 deliveries): ", calculateWage(55)); 

console.log("Test 3 (65 deliveries): ", calculateWage(65)); 

console.log("Test 4 (80 deliveries): ", calculateWage(80)); 

