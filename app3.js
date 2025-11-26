//DOM Manipultion

//Event Listener

//element.addEventListener("click",function)

const buttonTwo=document.querySelector('.btn-2');
console.log(buttonTwo);
function alertButton() {
    alert("I also love JavaScript");

}
buttonTwo.addEventListener("click",alertButton);

//mouse over

const newBackgroundColor=document.querySelector('.box-3');
// console.log(newBackgroundColor);

function changeBgColor() {
    newBackgroundColor.style.backgroundColor='blue';
}
newBackgroundColor.addEventListener('mouseover',changeBgColor);
