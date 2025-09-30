
import { TodoFilter } from "../components/todo-filter/todo-filter.js";
import { TodoForm } from "../components/todo-form/todo-form.js";
import { TodoItem } from "../components/todo-item/todo-item.js";
import { TodoApp } from "../components/todo-app/todo-app.js";
import { showMessage } from "../functions/functions.js";
import { addTaskToList } from "../functions/functions.js";

const editModal = document.querySelector('#editModal')
const closeEditModalBtn = document.querySelector('#closeEdit')
const editForm = document.querySelector('#editForm')
let taskArrey = []
function closeEditModal() {
    editModal.style.display = 'none'
    
}
function changeTaskArrey(task , id) {
    const index = taskArrey.findIndex((item)=>{
        return item.id === id
    })
    taskArrey[index].task = task
}
function removeFromArrey(id) {
    taskArrey = taskArrey.filter((item)=>{
        return item.id != id
    })
}
function changeStatusArrey(status , id) {
    const index = taskArrey.findIndex((item)=>{
        return item.id === id
    })
    taskArrey[index].task.status = status
}
function getTasksFromBackend() {
    fetch('https://todolist-50271-default-rtdb.firebaseio.com/tasks.json')
    .then(res=>{
        if (res.ok) {
            return res.json()
        } else {
            throw new Error('can not get tasks from server')
        }
    }).then(data=>{
        
        if (data === null) {
            
        } else {
            data = new Map(Object.entries(data))
            
            data.forEach((task , id) => {
                taskArrey.push({task:task , id:id})
                addTaskToList(task , id)
                
            });
        }
    }).catch(err=>showMessage(err.message,'red',3000))
}
window.addEventListener('load' , getTasksFromBackend)
editForm.addEventListener('submit' ,e=>(e.preventDefault()))
closeEditModalBtn.addEventListener('click' , closeEditModal)
window.customElements.define('todo-filter' , TodoFilter)
window.customElements.define('todo-app' , TodoApp)
window.customElements.define('todo-form' , TodoForm)
window.customElements.define('todo-item' , TodoItem)
export{ editModal , taskArrey ,  removeFromArrey , changeTaskArrey ,changeStatusArrey }
