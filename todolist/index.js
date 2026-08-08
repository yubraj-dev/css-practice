const form = document.querySelector("form");
const alltasks = document.querySelector("#alltasks");
const input = document.querySelector("input");
form.addEventListener('submit',(e)=>{
    e.preventDefault();

    const text = input.value.trim();
    console.log(text);
    if(text==""){
        return;
    }
    const parent  = document.createElement('div');

    const task = document.createElement('span');
    task.textContent= text;
    

    const donebutton = document.createElement('button');
    donebutton.textContent = "Done";
    


    const deletebutton = document.createElement('button');
    deletebutton.textContent =  "Delete";

    parent.append(task,donebutton,deletebutton);
    alltasks.append(parent);

    deletebutton.addEventListener('click',()=>{
        parent.remove();
    })

    donebutton.addEventListener('click',()=>{
        task.style.color='grey';
        task.style.textDecoration='line-through';
        deletebutton.hidden="true";
        donebutton.hidden="true";
       

    })

    form.reset();
})