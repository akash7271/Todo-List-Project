let todolist=[
    // {item:"milk", dueDate:'9/10/2025'},
    // {item:"bread", dueDate:'10/10/2025'}
];
displayFunction();
let addButton=document.querySelector("#btn-add");

function addFunction(){
    let inputField=document.querySelector("#todo-input");
    let dateField=document.querySelector("#todo-date");
    let inputValue=inputField.value;
    let dateValue=dateField.value;
    todolist.push({item:inputValue, dueDate:dateValue})
    inputField.value="";
    dateField.value="";
    displayFunction();
}
function displayFunction(){
    let containerelement=document.querySelector(".todo-container");
    let newHtml='';
    for(let i=0;i<todolist.length;i++){
        newHtml+=`
       
        <span>${todolist[i].item}</span>
        <span>${todolist[i].dueDate}</span>
        <button class="btn-delete" onClick='todolist.splice(${i},1); displayFunction()'>Delete</button>
        `;
        
    }
    containerelement.innerHTML=newHtml
    
}


addButton.addEventListener("click", addFunction)