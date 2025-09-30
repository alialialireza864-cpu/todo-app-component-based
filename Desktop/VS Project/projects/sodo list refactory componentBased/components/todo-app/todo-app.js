
const template = document.createElement('template')
template.innerHTML=`
<link rel="stylesheet" href="components/todo-app/todo-app.css">
<link rel="stylesheet" href="components/componentStyle.css">
<div >
      <h1>Task Manager</h1>
      
      <!-- Add Task Form -->
    <slot name="taskForm"></slot>
<!-- HTML -->
<slot name="messageBox"></slot>

    <!-- Task List -->
    

      <slot name="taskList"></slot>
    
  </div>
`
class TodoApp extends HTMLElement{
    constructor(){
        super()
        this.attachShadow({mode:'open'})
        
        this.shadowRoot.appendChild(template.content.cloneNode(true))

    }
    

}
export { TodoApp }
