console.log("Function 1")

let arrayNumbers1 = [2, 7, 3, 19, 5];
let arrayNumbers2 = [];
let arrayNumbers3 = [1, 2, 3, 4, 5, 6, 7];

function minMaxMedia(array) {

    if (array.length > 0) {
        let min = Math.min(...array);
        let max = Math.max(...array);
        let media;

        let sum = 0;
        for (let i = 0; i < array.length; i++) {
            sum += array[i];
        }

        media = sum / array.length;

        return `min = ${min}; max = ${max}; media = ${media}`;

    } else {
        return "This array is empty";
    }

}

console.log(minMaxMedia(arrayNumbers1));
console.log(minMaxMedia(arrayNumbers2));
console.log(minMaxMedia(arrayNumbers3));

console.log("=".repeat(50));
console.log("Function 2")

let word1 = "hello";
let word2 = "radar"
let word3 = "huge"

function isPalindrome(palavra) {

    let inverso = "";

    for (i = palavra.length - 1; i > -1; i--) {
        inverso += palavra[i];
    }

    if (inverso == palavra) {
        return true;
    } else {
        return false;
    }

}


console.log("Is palindrome: " + isPalindrome(word1));
console.log("Is palindrome: " + isPalindrome(word2));
console.log("Is palindrome: " + isPalindrome(word3));

console.log("=".repeat(50));
console.log("Function 3");

let text = `O desenvolvimento de software exige prática.
A prática melhora o desenvolvimento de software.
Programar exige dedicação, e a dedicação melhora a prática.
O desenvolvimento exige paciência.`;



function wordsCount(text) {
    let wordsArray = [];
    let newWord = "";

    for (let i = 0; i < text.length; i++) {
        if (text[i] != " " && text[i] != "," && text[i] != ".") {
            newWord += text[i];
        }
        else {
            if (newWord != "") {
                newWord = newWord.toLowerCase();
                wordsArray.push(newWord);
                console.log(newWord);
                newWord = "";
            }
        }
    }
}

