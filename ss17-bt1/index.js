let h1 = document.querySelector("#h1");

let btn = document.getElementById("btn");
console.log(btn);

btn.onclick = function(){
    h1.style.display ="none";
}
let btn2 = document.getElementById("btn2");
console.log(btn2);
btn2.addEventListener("click", function(){
    h1.style.display = "block";
})

