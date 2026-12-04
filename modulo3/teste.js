
let text = `O desenvolvimento de software exige prática. A prática melhora o desenvolvimento de software. Programar exige dedicação, e a dedicação melhora a prática. O desenvolvimento exige paciência.`;


let wordsArray = [];
let newWord = ["", 1];

for (let i = 0; i < text.length; i++) {
    if (text[i] != " " && text[i] != "," && text[i] != ".") {
        newWord[0][0] += text[i];
    }
    else {
        if (newWord != "") {
            newWord = newWord[0][0].toLowerCase();
            wordsArray.push(newWord);
            console.log(newWord);
            newWord = ["", 1];
        }
    }
}

console.log(wordsArray)

