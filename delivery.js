// delivery.js - calculates the delivery fee for an order
// Rules: free for members or for orders of 50 or more,
// otherwise 3 plus 0.5 per kilometer.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const baseFee = 3;
const feePerKm = 0.5;
let fee = baseFee + distanceKm * feePerKm;

// decision
if (isMember || orderTotal >= 50) {
  fee = 0;
}

let feeText;
if (fee === 0) {
  feeText = "delivery is free";
} else {
  feeText = `the delivery fee is ${fee}`;
}

// result
console.log(
  `Order total ${orderTotal}, distance ${distanceKm} km, member: ${isMember} - ${feeText}.`,
);
