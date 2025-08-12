let decrease = document.getElementById("dec")
let increase = document.getElementById("inc")
let count = document.getElementById("count")
let reset = document.getElementById("reset")
let mul = document.getElementById("mul")

value = 0

increase.onclick = function () {
    value++;
    count.textContent = value
}
decrease.onclick = function () {
    if(value > 0){
    value--;
   count.textContent = value

    }  
}
reset.onclick = function (value = 0) {
    value = 0
    count.textContent = value

}


mul.onclick = function() {
  let multiplier = prompt("Кандай санга көбөйтүүнү каалайсыз?");
    if (multiplier !== null && !isNaN(multiplier)&& multiplier !== "") {
     value = value * parseInt(multiplier);
     count.textContent = value;
    }
};
