function showMessage(message,color,ms) {
    messageBox.classList.add('show')
    messageBox.textContent = message
    messageBox.style.color = color
    setTimeout(()=>messageBox.classList.remove('show') , ms)
}
function addTaskToList(task ,id) {

    taskList.insertAdjacentHTML('afterbegin' , `<todo-item data-id="${id}" taskTitle="${task.title}" taskDes="${task.description}" taskDate="${task.date}" TaskStatus="${task.status}"> </todo-item>` )
}


export { showMessage , addTaskToList }