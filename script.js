const textarea = document.getElementById("message");
const counter = document.getElementById("counter");
const warning = document.getElementById("warning");

const maxCharacters = 200;

textarea.addEventListener("input", function(){

    let textLength = textarea.value.length;

    if(textLength > maxCharacters){

        textarea.value =
        textarea.value.substring(0, maxCharacters);

        textLength = maxCharacters;

        warning.textContent =
        "Character limit reached!";
    }
    else{
        warning.textContent = "";
    }

    counter.textContent =
    textLength + "/" + maxCharacters + " characters";
});