"use strict";
// In this program we have demonstrated the use of type alias by using union
function makePayment(payment) {
    console.log(`The payment used is ${payment}`);
}
makePayment("UPI");
makePayment("Credit Card");
