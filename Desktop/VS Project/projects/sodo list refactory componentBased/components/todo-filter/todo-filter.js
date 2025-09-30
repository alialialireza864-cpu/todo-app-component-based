import { taskArrey } from "../../js/app.js"
import { addTaskToList } from "../../functions/functions.js"
const template = document.createElement('template')
template.innerHTML=`
<link rel="stylesheet" href="components/todo-filter/todo-filter.css">
<link rel="stylesheet" href="components/componentStyle.css">
<div class="fab-container">
<button class="fab" data-filter="all">📋 All</button>
<button class="fab" data-filter="done">✔ Done</button>
<button class="fab" data-filter="pending">⏳ Pending</button>
</div>
`
class TodoFilter extends HTMLElement{
    constructor(){
        super()
        this.attachShadow({mode:'open'})
        this.shadowRoot.appendChild(template.content.cloneNode(true))
    }
    connectedCallback(){
       this.shadowRoot.querySelectorAll('button').forEach((btn)=>{
        btn.addEventListener('click' ,(e)=> this.filterTask(e))
       })
    }
    filterTask = (e)=>{
      
        let tasks = [...taskArrey]
     
        let filter = e.target.dataset.filter
 
        
        // switch (filter) {
        //     case 'done':
                
        //         break;
        //     case 'pending':
                
        //         break;
            
        //     default:
        //         break;
        // }
        if (filter ===  'all') {
            taskList.innerHTML = ''
            taskArrey.forEach(item=>{
                addTaskToList(item.task , item.id)
            })
        } else {
            taskList.innerHTML = ''
            tasks = tasks.filter((item)=>{
                return item.task.status === filter
            })
            tasks.forEach(item=>{
                addTaskToList(item.task , item.id)
            })
            
        }
    }
}
export { TodoFilter }
