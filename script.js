function appendToDisplay(val){
 let display = document.getElementById("display");

 if(val === "="){
    display.value = eval(display.value);
 } else {
    display.value += val; // here value is plus
 }
 
}
function calculate() {
   let display = document.getElementById("display");
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

function percentage(){
   let display = document.getElementById("display");
   let value = display.value;
   display.value = value/100;
}

function clearDisplay(){
   let display = document.getElementById("display");
   let value = display.value;
   display.value = ""; 
}

function deleteLast(){
   let display = document.getElementById("display");
   display.value = display.value.slice(0,-1);

}