import { showMessage , addTaskToList } from "../../functions/functions.js"
import { taskArrey } from "../../js/app.js"
{/* <form id="taskForm" class="task-form">
      <input type="text" id="title" placeholder="Task title" required>
      <textarea id="description" placeholder="Task description" rows="3"></textarea>
      <input type="date" id="date" required>
      <button type="submit" class="btn">➕ Add Task</button>
    </form> */}
const template = document.createElement('template')
template.innerHTML=`
<link rel="stylesheet" href="components/todo-form/todo-form.css">
<link rel="stylesheet" href="components/componentStyle.css">
<form id="taskForm" class="task-form">
      <input type="text" id="title" placeholder="Task title" required>
      <textarea id="description" placeholder="Task description" rows="3"></textarea>
      <input type="date" id="date" required>
      <button type="submit" class="btn">➕ Add Task</button>
    </form>
`
class TodoForm extends HTMLElement{
    constructor(){
        super()
        this.attachShadow({mode:'open'})
        this.shadowRoot.appendChild(template.content.cloneNode(true))
    }
    connectedCallback(){
        this.shadowRoot.querySelector('form').addEventListener('submit',e=>{
            e.preventDefault()
            const task = {
                title: this.shadowRoot.querySelector('#title').value,
                description: this.shadowRoot.querySelector('#description').value,
                date: this.shadowRoot.querySelector('#date').value,
                status:'pending'
            }
            this.addTask(task)
        })
    }
    addTask(task){
        fetch('https://todolist-50271-default-rtdb.firebaseio.com/tasks.json',{
        method:'POST',
        headers:{
            'Content-Type' : 'application/json'
        },
        body: JSON.stringify(task)
    }).then(res=>{
        if (res.ok) {
            this.shadowRoot.querySelector('#title').value = ''
            this.shadowRoot.querySelector('#description').value = ''
            this.shadowRoot.querySelector('#date').value = ''
            return res.json()
        } else {
            throw new Error('can not patch with fire base')
        }
    }).then(data=>{
        showMessage('task added successfully' , 'white' , 3000)
        taskArrey.push({task:task , id:data.name})
        addTaskToList(task,data.name)

    }).catch(err=>showMessage(err.message,'red' , 3000))
        
    }
}
export { TodoForm }
