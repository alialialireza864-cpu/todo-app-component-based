import { showMessage } from "../../functions/functions.js"
import { editModal , taskArrey , removeFromArrey ,changeTaskArrey , changeStatusArrey} from "../../js/app.js"
const template = document.createElement('template')
template.innerHTML=`
<link rel="stylesheet" href="components/todo-item/todo-item.css">
<link rel="stylesheet" href="components/componentStyle.css">
<li data-id="1" class="task-item" >
        <div class="task-info">
          <h3>Task Title</h3>
          <p class="desc">This is a sample task description</p>
          <small>Due: 2025-09-06</small>
        </div>
        <div class="task-actions">
          <button class="done-btn">✔</button>
          <button class="edit-btn">✏</button>
          <button class="delete-btn">🗑</button>
        </div>
      </li>
`
class TodoItem extends HTMLElement{
    constructor(){
        super()
        this.attachShadow({mode:'open'})
        this.shadowRoot.appendChild(template.content.cloneNode(true))
    }
    connectedCallback(){
      
      this.shadowRoot.querySelector('h3').textContent = this.getAttribute('taskTitle')
      this.shadowRoot.querySelector('small').textContent = `Due: ${this.getAttribute('taskDate')}`
      this.shadowRoot.querySelector('p').textContent = this.getAttribute('taskDes')
    if (this.getAttribute('taskStatus') === 'done') {
      this.shadowRoot.querySelector('li').classList.add('task-done')
    } 
      this.shadowRoot.querySelectorAll('button').forEach((btn)=>{
        switch (btn.className) {
          case 'done-btn':
            btn.addEventListener('click' , this.changeStatus)
            break;
          case 'edit-btn':
            btn.addEventListener('click' , this.openEditModal)
            break;
          default:
            btn.addEventListener('click' , this.removeTask )
            break;
        }
      })
      

    }
    removeTask = ()=>{
      fetch(`https://todolist-50271-default-rtdb.firebaseio.com/tasks/${this.dataset.id}.json`,{
        method:'DELETE'
      }).then(res=>{
        if (res.ok) {
          showMessage('task removed successfully!' , 'orange' , 3000)
          
          removeFromArrey(this.dataset.id)
          this.remove()
        } else {
          throw new Error('can not delete task!')
        }
      }).catch(err=>showMessage(err.message , 'red' , 3000))
    }
    editTask = ()=>{
       const editTitleInput = editModal.querySelector('#editTitle')
          const editDescriptionInput = editModal.querySelector('#editDescription')
          const editDateInput = editModal.querySelector('#editDate')
          let status
          if (this.shadowRoot.querySelector('li').classList.contains('task-done')) {
            status = 'done'
          } else {
            status = 'pending'
          }
          const task = {
            title: editTitleInput.value,
            description:editDescriptionInput.value,
            date: editDateInput.value,
            status:status
          }
          
      fetch(`https://todolist-50271-default-rtdb.firebaseio.com/tasks/${this.dataset.id}.json`, {
        method:'PUT',
        headers:{
          'Content-Type': 'application/json'
        },
        body:JSON.stringify(task)
      }).then(res=>{
        
        if (res.ok) {
          
          this.shadowRoot.querySelector('h3').textContent = editTitleInput.value
          this.shadowRoot.querySelector('p').textContent = editDescriptionInput.value
          this.shadowRoot.querySelector('small').textContent = `Due: ${editDateInput.value}`
          editTitleInput.value = ''
          editDescriptionInput.value = ''
          editDateInput.value = ''
          editModal.style.display = 'none'
          changeTaskArrey(task , this.dataset.id)
          showMessage('task edited successfully!' , 'blue' , 3000)
        } else {
          throw new Error('can not edit task!')
        }
      }).catch(err=>showMessage(err.message , 'red' , 3000))
    }
    openEditModal = ()=>{
      const editTitleInput = editModal.querySelector('#editTitle')
      const editDescriptionInput = editModal.querySelector('#editDescription')
      const editDateInput = editModal.querySelector('#editDate')
      editModal.style.display = 'flex'
      editTitleInput.value = this.shadowRoot.querySelector('h3').textContent
      editDescriptionInput.value = this.shadowRoot.querySelector('p').textContent
      editDateInput.value = this.shadowRoot.querySelector('small').textContent.slice(5)
      // editModal.querySelector('form').removeEventListener('click' , this.editTask )
      editModal.querySelector('button').addEventListener('click' , this.editTask )

    }
    changeStatus = ()=>{
      const li = this.shadowRoot.querySelector('li')
      let newStatus
      if (li.classList.contains('task-done')) {
        newStatus = 'pending'
      } else {
        newStatus = 'done'
        
      }
      fetch(`https://todolist-50271-default-rtdb.firebaseio.com/tasks/${this.dataset.id}.json`, {
        method:'PATCH',
        headers:{
          'Content-Type': 'application/json'
        },
        body:JSON.stringify({
          
          status:newStatus
        }
        )
      }).then(res=>{
        if (res.ok) {
          changeStatusArrey(newStatus , this.dataset.id)
          showMessage('status changed successfully' , 'blue' , 3000)
          if (newStatus === 'done') {
            li.classList.add('task-done')
          } else {
            li.classList.remove('task-done') 
          }
        } else {
          throw new Error('can not change status!')
        }
      }).catch(err=>showMessage(err.message,'red',3000))
    }
    static observedAttribute(){
      return['taskTitle' , 'taskDes' , 'taskDate' , 'taskStatus']
    }
}
export { TodoItem }
