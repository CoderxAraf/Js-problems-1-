const ticketPrice = 800;
const age = 25;
const isStudent = true;

let price = ticketPrice;

if (age < 10) {
  price = 0;
} 
else if (isStudent) {
  price *= 0.5;
} 
else if (age >= 60) {
  price *= 0.85;
}
console.log(`Ticket price: ${price} tk`);