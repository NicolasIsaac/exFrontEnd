console.log("Function 1")

let arrayNumbers1 = [2, 7, 3, 19, 5];
let arrayNumbers2 = [];
let arrayNumbers3 = [1, 2, 3, 4, 5, 6, 7];

function minMaxMedia(array) {

    let MinMaxMedia = {};

    if (array.length > 0) {
        MinMaxMedia["min"] = Math.min(...array);
        MinMaxMedia['max'] = Math.max(...array);

        let sum = 0;
        for (let i = 0; i < array.length; i++) {
            sum += array[i];
        }

        MinMaxMedia["media"] = sum / array.length;

        return MinMaxMedia;

    } else {
        return null;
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

    for (let i = palavra.length - 1; i > -1; i--) {
        inverso += palavra[i];
    }

    return inverso === palavra;

}


console.log("Is palindrome: " + isPalindrome(word1));
console.log("Is palindrome: " + isPalindrome(word2));
console.log("Is palindrome: " + isPalindrome(word3));

console.log("=".repeat(50));
console.log("Function 3");

let example = `O desenvolvimento de software exige prática.
A prática melhora o desenvolvimento de software.
Programar exige dedicação, e a dedicação melhora a prática.
O desenvolvimento exige paciência.`;

let example2 = "Casa, casa! CASA?"

let example3 = "oi!"

function wordsCount(text) {
    let words = {};
    let newWord = "";

    function addWord() {
        if (newWord != "") {
            newWord = newWord.toLowerCase();
            if (!(newWord in words)) {
                words[newWord] = 1;
            } else {
                words[newWord] += 1;
            }
            newWord = "";
        }
    }

    for (let i = 0; i < text.length; i++) {
        if (/[a-zA-ZÀ-ÿ]/.test(text[i])) {
            newWord += text[i];
        }
        else {

            addWord();
        }
    }

    addWord();
    return words;
}

console.log(wordsCount(example));
console.log(wordsCount(example2));
console.log(wordsCount(example3));
