"use strict";
// In this program we are using Enum and specifically using Union Type alias
function makePayment(payment) {
    switch (payment.toUpperCase()) {
        case "UPI":
            console.log(`You are using the ${payment} payment`);
            break;
        case "CREDITCARD":
            console.log(`You are using the ${payment} payment`);
            break;
        default:
            console.log(`You are using the ${payment} payment`);
    }
}
makePayment("CreditCard");
makePayment("UPI");
