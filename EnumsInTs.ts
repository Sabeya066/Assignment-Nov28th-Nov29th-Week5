/* In this program we are going to use the Enums concept and functions to handle differnt environments
efficiently */

enum environments {

    "LOCAL",
    "DEVELOPMENT",
    "STAGING",
    "PRODUCTION"

}

function runTests(env: environments): void {

    console.log(`The environment in which the tests are running is: ${env}`);

}

runTests(environments.DEVELOPMENT);
runTests(environments.PRODUCTION);
runTests(environments.STAGING);
runTests(environments.LOCAL);

/* O/P: The environment in which the tests are running is: 1
The environment in which the tests are running is: 3
The environment in which the tests are running is: 2
The environment in which the tests are running is: 0 */