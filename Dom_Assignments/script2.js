let themeBtn=document.getElementById("theme-btn");
let body=document.querySelector("body");
let highlight=document.getElementById("hover-box");
let swapBtn=document.getElementById("swap-btn");
let image=document.getElementById("profile-pic");
let disBtn=document.getElementById("disable-btn");
let itemsList=document.getElementById("item-list");
let addItem=document.getElementById("add-item-btn");
let i=1

themeBtn.addEventListener("click",()=>{
    let mode=body.classList;
    body.classList.toggle("dark-mode")
   
})
highlight.addEventListener("mouseenter",()=>{
    highlight.classList.add("highlight");
})
highlight.addEventListener("mouseleave",()=>{
    highlight.classList.remove("highlight");
})
swapBtn.addEventListener("click",()=>{
    image.setAttribute("src","/matin.jpg");
    image.setAttribute("alt","new profile image")
})
disBtn.addEventListener("click",()=>{
    // disBtn.setAttribute("disabled","true")
    disBtn.disabled=true;
})
addItem.addEventListener("click",()=>{
  
 let listItem=document.createElement("li");
 
    listItem.innerText=`new dynamically added item ${i}`
    i++;
    itemsList.append(listItem);

    

})
