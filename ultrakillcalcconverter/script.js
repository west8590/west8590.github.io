let inBox = document.getElementById("inBox");
let outBox = document.getElementById("outBox");

const B62ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

function B62Encode(str) {
    let result = "";
    for (let i = 0; i < str.length; i++) {
        const code = str.charCodeAt(i);

        if (code > 255) {
            throw new Error(`Character '${str[i]}' exceeds 1-byte ASCII/Latin-1 range.`);
        }

        const first = B62ALPHABET[Math.floor(code / 62)];
        const second = B62ALPHABET[code % 62];

        result += first + second;
    }
    return result;
}
function B62Decode(encodedStr) {
    if (encodedStr.length % 2 !== 0) {
        throw new Error("Input string length must be a multiple of 2.");
    }

    const decodedValues = [];

    for (let i = 0; i < encodedStr.length; i += 2) {
        const firstChar = encodedStr[i];
        const secondChar = encodedStr[i + 1];

        const val1 = B62ALPHABET.indexOf(firstChar);
        const val2 = B62ALPHABET.indexOf(secondChar);

        if (val1 === -1 || val2 === -1) {
            throw new Error(`Invalid Base62 character found at index ${i}`);
        }

        const number = val1 * 62 + val2;
        decodedValues.push(number);
    }

    return String.fromCharCode(...decodedValues);
}

function convert(){
    let input = inBox.value;
    if (input.startsWith("https://")){
        input = input.substr(8,input.length);
    }
    if (input.startsWith("www.")){
        input = input.substr(4,input.length);
    }
    
    if (input.startsWith("grun1.com/utils/timeCalc.html?")){
        input = input.substr(30,input.length);
        let urlContents = input.split("&");
        let URL = "west8590.github.io/ultrakillcalc/?t=";
        let prevt = false;

        for (urlValue of urlContents){
            if (urlValue.charAt(0) != "c" && urlValue.charAt(0) != "t"){
                continue;
            }
            if (urlValue.charAt(0) == "t"){
                prevt = true;
            }else{
                if (!prevt){
                    URL += "_";
                }
                prevt = false;
            }
            let value = urlValue.split("=")[1];
            value = value.replaceAll("%20", " ");
            URL += B62Encode(value) + "_";
        }
        if (URL.endsWith("_")){
            URL = URL.substr(0,URL.length-1);
        }
        outBox.value = URL;
        return;
    }
    if (input.startsWith("west8590.github.io/ultrakillcalc/?")){
        input = input.substr(36,input.length);
        if (input.endsWith("&d=1")){
            input = input.substr(0.input.length-4);
        }
        alert(input);
        let urlContents = input.split("_");
        let URL = "grun1.com/utils/timeCalc.html?";
        for (let i = 0; i < urlContents.length; i++){
            let curSplit = "";
            if (i % 2 == 0){
                curSplit += "t";
            }else{
                curSplit += "c";
            }
            curSplit += Math.ceil((i+1)/2) + "=";
            curSplit += B62Decode(urlContents[i]);
            URL += curSplit + "&";
        }
        if (URL.endsWith("&")){
            URL = URL.substr(0,URL.length-1);
        }
        outBox.value = URL;
        return;
    }
    outBox.value = "Error";
}
