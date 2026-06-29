const userForm = document.getElementById("user-form");
const displayName = document.getElementById("display-name");
const userInp = document.getElementById("username-input");
const btns = document.querySelectorAll(".delete-btn");
const container = document.querySelector(".box");
const colorBTn =document.getElementById('color-parent-btn');

//task1
userForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    displayName.innerText=`${userInp.value}`;
})

//task2
btns.forEach((btn)=>{
    btn.addEventListener("click",()=>{
    parentele=btn.parentElement
     parentele.remove();  
    })
})

//task3
console.log(container.children.length);
colorBTn.addEventListener("click",(e)=>{
parentele=e.target.parentElement;
parentele.style.backgroundColor="lightblue"
})