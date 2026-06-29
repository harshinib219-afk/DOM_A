const chatInp = document.getElementById("chat-input");
const chatmsgs = document.getElementById("chat-messages");
const alertBtn = document.getElementById("alert-btn");
const alertMsg = document.getElementById("alert-msg");
const startBtn = document.getElementById("start-btn");
const stopBtn = document.getElementById("stop-btn");
const counterDisplay = document.getElementById("counter-display");
const saveBtn = document.getElementById("save-btn");
const nameInp = document.getElementById("name-input");
const greetName = document.getElementById("greeting-name");
const parent = document.getElementById("delegation-list");

let count = 0;
let timerId = null;

// task1 keyboard events
chatInp.addEventListener("keydown",(e)=>{
    if(e.key === "Enter"){
        const li = document.createElement("li");
        li.innerText=e.target.value;
        chatmsgs.append(li);
        chatInp.value="";
    }
    
})

// task2 timers
alertBtn.addEventListener("click",()=>{
    alertMsg.style.display="block";
    setTimeout(()=>{
       alertMsg.style.display="none";
    },3000);
   

})
startBtn.addEventListener("click",()=>{
    const intervalId =setInterval(()=>{
        count++;
        counterDisplay.innerText=count;
        
    },1000)
    timerId=intervalId;
})
stopBtn.addEventListener("click",()=>{
    clearInterval(timerId);
})

//task3 Local Storage
document.addEventListener("DOMContentLoaded",()=>{
    const savedName = localStorage.getItem('savedName');
    if(savedName){
        greetName.innerText = savedName;
    }
})
saveBtn.addEventListener("click",()=>{
    let value = nameInp.value
    localStorage.setItem("savedName",value);
    nameInp.value='';
})

//task4 Event Delegation
parent.addEventListener("click",(e)=>{
    let targetele = e.target;
   if( targetele.tagName === "LI"){
    targetele.classList.toggle("completed");
   }
})