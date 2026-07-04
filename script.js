// ==========================
// ADVANCED CALCULATOR
// ==========================

const display = document.getElementById("display");
const historyList = document.getElementById("history-list");
const themeBtn = document.getElementById("theme-btn");

let memory = 0;

// ==========================
// DISPLAY FUNCTIONS
// ==========================

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// ==========================
// CALCULATE
// ==========================

function calculate() {

    if (display.value === "") return;

    try {

        let expression = display.value;

        expression = expression.replace(/÷/g, "/");
        expression = expression.replace(/×/g, "*");

        let result = eval(expression);

        addHistory(display.value + " = " + result);

        display.value = result;

    } catch {

        display.value = "Error";

        setTimeout(() => {

            display.value = "";

        }, 1500);

    }

}

// ==========================
// HISTORY
// ==========================

function addHistory(text) {

    if(historyList.children.length === 1 &&
       historyList.children[0].innerText === "No calculations yet.")
    {
        historyList.innerHTML="";
    }

    const li=document.createElement("li");

    li.textContent=text;

    historyList.prepend(li);

}

function clearHistory(){

    historyList.innerHTML="<li>No calculations yet.</li>";

}

// ==========================
// MEMORY FUNCTIONS
// ==========================

function memoryAdd(){

    let value=parseFloat(display.value);

    if(!isNaN(value))
        memory+=value;

}

function memorySubtract(){

    let value=parseFloat(display.value);

    if(!isNaN(value))
        memory-=value;

}

function memoryRecall(){

    display.value=memory;

}

function memoryClear(){

    memory=0;

}

// ==========================
// SCIENTIFIC FUNCTIONS
// ==========================

function square(){

    let value=parseFloat(display.value);

    if(!isNaN(value))
        display.value=value*value;

}

function cube(){

    let value=parseFloat(display.value);

    if(!isNaN(value))
        display.value=value*value*value;

}

function squareRoot(){

    let value=parseFloat(display.value);

    if(!isNaN(value))
        display.value=Math.sqrt(value);

}

function percentage(){

    let value=parseFloat(display.value);

    if(!isNaN(value))
        display.value=value/100;

}

// ==========================
// COPY RESULT
// ==========================

function copyResult(){

    navigator.clipboard.writeText(display.value);

    alert("Result copied!");

}

// ==========================
// DARK MODE
// ==========================

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        themeBtn.innerHTML='<i class="fa-solid fa-sun"></i>';

    }

    else{

        themeBtn.innerHTML='<i class="fa-solid fa-moon"></i>';

    }

});

// ==========================
// KEYBOARD SUPPORT
// ==========================

document.addEventListener("keydown",(event)=>{

    const key=event.key;

    if(!isNaN(key) || "+-*/.%()".includes(key))
    {
        appendValue(key);
    }

    if(key==="Enter")
    {
        event.preventDefault();
        calculate();
    }

    if(key==="Backspace")
    {
        deleteLast();
    }

    if(key==="Escape")
    {
        clearDisplay();
    }

});

// ==========================
// LIVE PREVIEW
// ==========================

display.addEventListener("input",()=>{

    const preview=document.getElementById("preview-result");

    try{

        if(display.value==="")
        {
            preview.innerHTML="";
            return;
        }

        let exp=display.value;

        exp=exp.replace(/÷/g,"/");
        exp=exp.replace(/×/g,"*");

        preview.innerHTML="= "+eval(exp);

    }

    catch{

        preview.innerHTML="";

    }

});

// ==========================
// BUTTON ANIMATION
// ==========================

const buttons=document.querySelectorAll("button");

buttons.forEach(btn=>{

    btn.addEventListener("click",()=>{

        btn.style.transform="scale(0.95)";

        setTimeout(()=>{

            btn.style.transform="scale(1)";

        },100);

    });

});

// ==========================
// STARTUP
// ==========================

display.value="";