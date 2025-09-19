const text = "clean code";

setInterval(go, 500);
var i = 0;
let oda = true

function go() {
    if (oda)
    {
        document.getElementById("text").innerHTML += text[i];
        i++;
    }

    if(i == text.length + 1)
        oda = false

    if(!oda)
    {
        document.getElementById("text").innerHTML = text.substring(0, i - 1);
        i--;
    }

    if(i == 0)
        oda = true
}
