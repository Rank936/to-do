document.getElementById("addButton").addEventListener("click", function() {
    const title = document.getElementById("taskTitle").value;
    const description = document.getElementById("taskDescription").value;
    
    if (title && description) {
        const taskList = document.getElementById("taskList");
        const listItem = document.createElement("li");

        listItem.innerHTML = `
            <strong>${title}</strong> ${description} 
            <button class="completeButton">Mark as Done</button>
        `;

        taskList.appendChild(listItem);
        
        document.getElementById("taskTitle").value = '';
        document.getElementById("taskDescription").value = '';

        listItem.querySelector(".completeButton").addEventListener("click", function() {
            listItem.classList.toggle("complete");
            this.textContent = this.textContent === 'Mark as Done' ? 'Undo' : 'Mark as Done';
        });
    } else {
        alert("Please fill out both fields.");
    }
});

