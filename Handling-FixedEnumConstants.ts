
// In this program we are learning how to represent the fixed set of constants

enum Environment {
    LOCAL,
    DEVELOPMENT,
    STAGING,
    PRODUCTION
}

function runTests(env: Environment): void {

    console.log(`The Environment in which the ongoing tests are running is: ${Environment[env]}`);
}

runTests(Environment.LOCAL);
runTests(Environment.DEVELOPMENT);
runTests(Environment.STAGING);
runTests(Environment.PRODUCTION);

/* O/P: The Environment in which the ongoing tests are running is: LOCAL
The Environment in which the ongoing tests are running is: DEVELOPMENT
The Environment in which the ongoing tests are running is: STAGING
The Environment in which the ongoing tests are running is: PRODUCTION */