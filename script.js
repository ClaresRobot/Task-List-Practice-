const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
function addTask() {
    if (inputBox.value === ''){
            alert("Please write a task.");
        }
        else{
            let li = document.createElement("li");
            li.innerHTML = inputBox.value;
            listContainer.appendChild(li);
            let checkSpan = document.createElement("span");
            checkSpan.className = "check";
            let checkImg = document.createElement("img");
            checkImg.src = "Assets/unchecked.png";
            checkImg.alt = "check";
            checkSpan.appendChild(checkImg);
            li.insertBefore(checkSpan, li.firstChild);
            let span = document.createElement("span");
            span.innerHTML = "\u00d7";
            li.appendChild(span);
            let dateInput = document.createElement("input");
            dateInput.type = "date";
            dateInput.style.display = "inline";
            dateInput.addEventListener("change", function() {
                li.dataset.dueDate = this.value;
                saveData();
            });
            li.appendChild(dateInput);
        }
        inputBox.value = "";
        saveData();

    }

 listContainer.addEventListener("click", function(e){
    const checkSpan = e.target.closest('.check');
    if (checkSpan) {
        const li = checkSpan.parentElement;
        li.classList.toggle("checked");
        const checkImg = checkSpan.querySelector('img');
        if (checkImg) {
            checkImg.src = li.classList.contains("checked") ? "Assets/checked.png" : "Assets/unchecked.png";
        }
        saveData();
        return;
    }

    if (e.target.tagName === "SPAN" && e.target.innerHTML === "\u00d7") {
        e.target.parentElement.remove();
        saveData();
        return;
    }

    if (e.target.tagName !== "INPUT" && e.target.tagName !== "SPAN" && e.target.closest('li') && !e.target.closest('li').querySelector('input[type="text"]')){
        const li = e.target.closest('li');
        editTask(li);
    }
 }, false);

 function editTask(li) {
    if(li.querySelector('input[type="text"]')) return; 
    const textNode = li.childNodes[1];
    const currentText = textNode.textContent.trim();
    const input = document.createElement("input");
    input.type = "text";
    input.value = currentText;
    li.replaceChild(input, textNode);
    input.focus();
    input.addEventListener("keydown", function(e) {
        if (e.key === "Enter") {
            const newText = input.value.trim();
            li.replaceChild(document.createTextNode(newText), input);
            saveData();
        }
    });
 }

 function saveData(){
    localStorage.setItem("data", listContainer.innerHTML);
 }
 function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");
    const lis = listContainer.querySelectorAll('li');
    lis.forEach(li => {
        const checkSpan = li.querySelector('.check');
        const checkImg = checkSpan ? checkSpan.querySelector('img') : null;
        if(checkImg){
            checkImg.src = li.classList.contains("checked") ? "Assets/checked.png" : "Assets/unchecked.png";
        }
    });
 }
 showTask();

 setInterval(checkDueDates, 60000); // Check every minute

 function checkDueDates() {
    const today = new Date().toISOString().split('T')[0];
    const lis = listContainer.querySelectorAll('li');
    lis.forEach(li => {
        const dueDate = li.dataset.dueDate;
        if (dueDate && dueDate <= today && !li.classList.contains('checked')) {
            li.classList.add('checked');
            const dateInput = li.querySelector('input[type="date"]');
            dateInput.style.display = "inline";
            saveData();
        }
    });
 }