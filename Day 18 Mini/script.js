// DAY 18 MINI PROJECT: BILL AND DISCOUNT CALCULATOR
// Open the browser Console (F12) to see the invoice.

const GST_RATE = 18;

// Get customer and order details.
const nameInput = prompt("Enter customer name:");
const itemInput = prompt("Enter item name:");
const priceInput = prompt("Enter price:");
const quantityInput = prompt("Enter quantity:");
const discountInput = prompt("Enter discount percentage:");

// Convert numeric inputs.
const price = Number(priceInput);
const quantity = Number(quantityInput);
const discountPercent = Number(discountInput);

// Clean names: capitalize the first letter of every word.
const customerName = nameInput.trim().toLowerCase()
    .split(" ")
    .filter(word => word !== "")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

const itemName = itemInput.trim().charAt(0).toUpperCase()
    + itemInput.trim().slice(1).toLowerCase();

// Calculate subtotal, discount and GST.
const subtotal = price * quantity;
const discountAmount = subtotal * (discountPercent / 100);
const amountAfterDiscount = subtotal - discountAmount;
const gstAmount = amountAfterDiscount * (GST_RATE / 100);
const total = amountAfterDiscount + gstAmount;

const savings = discountAmount;
const pricePerItemAfterTax = total / quantity;

// Invoice number: INV-0001 to INV-0999.
const randomNumber = Math.floor(Math.random() * 999) + 1;
const invoiceNumber = "INV-" + String(randomNumber).padStart(4, "0");

// Boolean checks.
const isBulkOrder = quantity >= 10;
const hasDiscount = discountPercent > 0;
const isValidPrice = price > 0 && !Number.isNaN(price);
const isBigBill = total > 1000 || quantity > 20;

// Print formatted invoice.
console.log("=".repeat(30));
console.log(`           INVOICE ${invoiceNumber}`);
console.log("=".repeat(30));
console.log(`${"Customer".padEnd(16)}: ${customerName}`);
console.log(`${"Item".padEnd(16)}: ${itemName}`);
console.log(`${"Price".padEnd(16)}: Rs. ${price.toFixed(2)}`);
console.log(`${"Quantity".padEnd(16)}: ${quantity}`);
console.log("-".repeat(30));
console.log(`${"Subtotal".padEnd(16)}: Rs. ${subtotal.toFixed(2)}`);
console.log(`${`Discount (${discountPercent}%)`.padEnd(16)}: Rs. ${discountAmount.toFixed(2)}`);
console.log(`${"After discount".padEnd(16)}: Rs. ${amountAfterDiscount.toFixed(2)}`);
console.log(`${`GST (${GST_RATE}%)`.padEnd(16)}: Rs. ${gstAmount.toFixed(2)}`);
console.log("-".repeat(30));
console.log(`${"TOTAL".padEnd(16)}: Rs. ${total.toFixed(2)}`);
console.log("=".repeat(30));
console.log(`Bulk order: ${isBulkOrder}`);
console.log(`Has discount: ${hasDiscount}`);
console.log(`Valid price: ${isValidPrice}`);
console.log(`Big bill: ${isBigBill}`);
console.log(`You saved: Rs. ${savings.toFixed(2)}`);
console.log(`Price per item after tax: Rs. ${pricePerItemAfterTax.toFixed(2)}`);

// If price is "abc", Number("abc") becomes NaN.
// Arithmetic using NaN produces NaN, so the invoice amounts show NaN.
// isValidPrice becomes false. Validation will be added in a later task.

/*
TESTS TABLE — run each case using the prompts.

Case A: Price 45.50, Quantity 12, Discount 10%
Expected total: Rs. 579.85
Printed total: Rs. 579.85

Case B: Price 100, Quantity 1, Discount 0%
Expected total: Rs. 118.00
Printed total: Rs. 118.00

Case C: Price 250, Quantity 3, Discount 20%
Expected total: Rs. 708.00
Printed total: Rs. 708.00

ERROR EXPERIMENT:
Enter abc as the price. Number("abc") returns NaN, so the invoice
calculations show NaN. The valid-price check is false.
*/
