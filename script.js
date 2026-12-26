//your JS code here. If required.
document.getElementById("calculate").addEventListener("click", function () {

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let operator = document.getElementById("operator").value;

    let result;

    if (operator === "+") {
        result = num1 + num2;
    } 
    else if (operator === "-") {
        result = num1 - num2;
    } 
    else if (operator === "*") {
        result = num1 * num2;
    } 
    else if (operator === "/") {
        result = num1 / num2;
    }

    document.getElementById("result").textContent = result;
});


document.getElementById("change_text").addEventListener("click", function () {

    let division = document.querySelectorAll(".division");

    division[0].textContent = "Bye";
    division[1].textContent = "Good Bye";
    division[2].textContent = "To";
    division[3].textContent = "Your";
    division[4].textContent = "Class";

});