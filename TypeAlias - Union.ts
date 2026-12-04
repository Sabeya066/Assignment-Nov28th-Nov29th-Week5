/* In this program we have demonstrated the use of type alias by using union
If we use type Alias in function, Upon calling we cannot pass any values we have to pass the 
values which strictly belongs to the type. */


type paymentType = "UPI" | "Credit Card" | "Paypal";

function makePayment(payment: paymentType) {

    console.log(`The payment used is ${payment}`);

}
makePayment("UPI");
makePayment("Credit Card");

/* O/P: The payment used is UPI
The payment used is Credit Card */