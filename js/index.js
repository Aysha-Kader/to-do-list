//accessing elements
const addTask=document.getElementById("addTask");
const addButton=document.getElementById("addButton");
const listTask=document.getElementById("listTask");

//add task
addButton.addEventListener("click",(e)=>{
   
    if(addTask.value===""){
        alert("Please enter a task");
        return;
    }


   let todoDiv=document.createElement("li");
   todoDiv.style.height="50px";
   todoDiv.className="d-flex justify-content-between   border border-2 border-secondary px-2 align-items-center ";

todoDiv.innerHTML=` <span class="text-white"> ${addTask.value} </span> <button  class=" btn text-center text-white" style="border-color: orangered;background-color:red;" >Delete </button> `
    listTask.appendChild(todoDiv);
    
   addTask.value="";
   
todoDiv.querySelector("button").addEventListener("click", () => {
  todoDiv.remove();
});
}
);





