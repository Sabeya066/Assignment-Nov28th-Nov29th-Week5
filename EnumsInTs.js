"use strict";
/* In this program we are going to use the Enums concept and functions to handle differnt environments
efficiently */
var environments;
(function (environments) {
    environments[environments["LOCAL"] = 0] = "LOCAL";
    environments[environments["DEVELOPMENT"] = 1] = "DEVELOPMENT";
    environments[environments["STAGING"] = 2] = "STAGING";
    environments[environments["PRODUCTION"] = 3] = "PRODUCTION";
})(environments || (environments = {}));
function runTests(env) {
    console.log(`The environment in which the tests are running is: ${env}`);
}
runTests(environments.DEVELOPMENT);
runTests(environments.PRODUCTION);
runTests(environments.STAGING);
runTests(environments.LOCAL);
