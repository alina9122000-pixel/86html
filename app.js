let input = document.getElementById("input");
let today = document.getElementById("today");
let after = document.getElementById("after");
let todayList = document.getElementById("todaylist");
let futureList = document.getElementById("futurelist");

function addtask(list) {
    let inputText = input.value.trim();
    if (inputText !== "") {
        let taskItem = document.createElement("li");
        taskItem.innerHTML = `<input type="checkbox"> ${inputText} <button class="remove">Remove</button>`;
        list.appendChild(taskItem);
        input.value = "";
        taskItem.querySelector(".remove").addEventListener("click", function () {
            taskItem.remove()
        })
    }
}

today.addEventListener("click", function() {
    addtask(todayList);
});

after.addEventListener("click", function() {
    addtask(futureList);
});






