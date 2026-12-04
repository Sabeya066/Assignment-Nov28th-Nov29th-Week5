// In this program we are going to apply the logic of Fibonacci series by using typescript


function fibonacci(num: number) {

    let firstTerm = 0;
    let secondTerm = 1;
    let iterable = num;

    console.log(`Fibonaaci series upto the given number ${num} is:`)

    while (iterable > 0) {

        console.log(firstTerm);
        let nextTerm = firstTerm + secondTerm;
        firstTerm = secondTerm;
        secondTerm = nextTerm;
        --iterable;

    }

}

fibonacci(6);
fibonacci(10);

/* O/P: Fibonaaci series upto the given number 6 is:
0
1
1
2
3
5 

Fibonaaci series upto the given number 10 is:
0
1
1
2
3
5
8
13
21
34

*/