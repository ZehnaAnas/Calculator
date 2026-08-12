
function calculate(){
    const num1 = Number(document.querySelector(".input-screen").value);
    const num2 = Number(document.querySelector(".input-screen2").value);
    const operator = document.querySelector(".operator-screen").value;

    if (operator==="+"){
        const total = num1 + num2
        document.querySelector(".results").innerHTML=total
    }
    if (operator==="-"){
        const total = num1 - num2
        document.querySelector(".results").innerHTML=total
    }
    if (operator==="*"){
        const total = num1 * num2
        document.querySelector(".results").innerHTML=total
    }
    if (operator==="/"){
        const total = num1 / num2
        document.querySelector(".results").innerHTML=total
    }
}