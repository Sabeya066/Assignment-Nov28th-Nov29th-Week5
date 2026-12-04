// In this program we are using Enum and specifically using Union Type alias

type paymentMethod = "UPI" | "CreditCard" | "Paypal";

function makePayment(payment: paymentMethod) {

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

/* O/P: You are using the CreditCard payment
You are using the UPI payment */