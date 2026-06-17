//create variables to store prices
let booksPrice = 100;
let tshirtPrice = 50;

//variables to store the quantity of books
let booksQuantity =40;
let tshirtQuantity = 100;

//variable to store tax Rate
let taxRate = 0.08;

//variable o store fixed shipping cost
const shippingFee = 5;

//expression to cal the sbttle cost of books
let booksSubtotal = booksPrice * booksQuantity;

//cal subttle cost of Tshirts
let tshirtSubtotal = tshirtPrice * tshirtQuantity;

//total cost of all items before tax
let subtotal = booksSubtotal * tshirtSubtotal;

//cal tax amount
let taxAmount = subtotal * taxRate;

//total cost of your order

let totalCost = subtotal + taxAmount + shippingFee;

console.log(totalCost);



