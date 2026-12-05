
let text = `O desenvolvimento de software exige prática. A prática melhora o desenvolvimento de software. Programar exige dedicação, e a dedicação melhora a prática. O desenvolvimento exige paciência`;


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


console.log(words);
