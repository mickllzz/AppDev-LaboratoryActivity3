// Michael Jerome S. Paderna BSCS 2-A 
// Laboratory Activity 3

const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

let baseNum = '6';

console.log("My Base Number is", baseNum);
console.log("Choose a function to run:");
console.log("1. Calculate Grade");
console.log("2. Show Stars");
console.log("3. Check if Prime");
console.log("4. Multiplication Table");

readline.question("Enter your choice (1-4): ", (choice) => {
    switch (choice) 
    {
        case '1':
            console.log("\nGrade:", calculateGrade(baseNum));
            break;
        case '2':
            console.log("\n");
            showStars(Number(baseNum));
            break;
        case '3':
            console.log("\nIs Prime:", isPrime(baseNum));
            break;
        case '4':
            multiplicationTable(baseNum);
            break;
        default:
            console.log("\nInvalid choice.");
    }

        readline.close();
});   


function calculateGrade(score)
{
    let baseNum = score;
    average = baseNum * 10 + 5;

    if (average < 60) return 'F';   
    if (average < 70) return 'D';   
    if (average < 80) return 'C';   
    if (average < 90) return 'B'; 
    return 'A';
}

function showStars(rows)
{
    for (let row = 1; row <= rows; row++) 
    {
        let pattern = '';

        for (let i = 0; i < row; i++)
        pattern += '*'; 

        console.log(pattern);
    }
}

function isPrime(n)
{
    for (let factor = 2; factor < n; factor++)
    { 
        if (n % factor === 0)
        { 
            return false; 
        }
    }

    return true; 
}

function multiplicationTable(n)
{
    console.log("\nMultiplication table by", n);

    for(let multiplier = 1; multiplier <= 10; multiplier++)
    {
        let result = n * multiplier 
        console.log(multiplier, "*", n, "=", result);
    }
}