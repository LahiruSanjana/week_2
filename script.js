window.addEventListener("load", () => {
    let userName = prompt("Enter your Name:");
    if (!userName || userName.trim() === "") {
        alert("Please enter a valid name.");
        userName = "Guest";
    }
    document.querySelector(".user_name").textContent = userName.trim();

    function updateDateTime() {
        const now = new Date();

        const options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
        document.querySelector(".container_header_date").textContent = now.toLocaleDateString('en-US', options);

        document.querySelector(".container_header_time h1").textContent = now.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        });
    }

    updateDateTime();
    setInterval(updateDateTime, 1000);  
});

const todobutton=document.querySelector(".todo_button");
const todoinput=document.querySelector(".todo_input");
const todocontainer=document.querySelector(".todo_container");

const addItem = [];

      function renderTodoList() {
      const todoItem=addItem.map((item, index)=>{
           return   `
        <div class="todo__item">
            <div class="todo__item__left">
                <input type="checkbox" class="completed" data-index="${index}" />
                <span class="items">${item}</span>
            </div>
            <div class="todo__item__right">
                <svg class="todo__delete__button" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="red" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M3 6h18" />
                    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                </svg>
            </div>
        </div>
        `
      })
       todocontainer.innerHTML=todoItem.join(" ");

       const checkboxes = document.querySelectorAll(".completed");
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener("change", (e) => {
            const index = e.target.dataset.index;
            const itemSpan = e.target.nextElementSibling;
            if (e.target.checked) {
                itemSpan.innerHTML = `<del>${addItem[index]}</del>`;
            } else {
                itemSpan.textContent = addItem[index];
            }
        });
    });

    
       const deleteButtons = document.querySelectorAll(".todo__delete__button");
    deleteButtons.forEach((button, index) => {
        button.addEventListener("click", () => {
            addItem.splice(index, 1);
            renderTodoList();
        });
    });
    }
      

    todobutton.addEventListener("click",()=>{
      const todoText=todoinput.value.trim();

      if(todoText===""){
        alert("Enter Valid Todo.")
        return;
      }

      addItem.push(todoText);
      todoinput.value="";
      renderTodoList();
    
})