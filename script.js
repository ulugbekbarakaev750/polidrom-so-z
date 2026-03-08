let soz = prompt("So'z kiriting:");
let reversedWord = soz.split("").reverse().join("");

if (soz.toLowerCase() === reversedWord.toLowerCase()) {
    alert(soz + " bu palindrom so'z");
} else {
    alert(soz + " bu palindrom emas");
}