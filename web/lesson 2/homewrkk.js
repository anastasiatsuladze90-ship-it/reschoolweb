document.getElementById("add-btn").addEventListener("click", function() {
    const input = document.getElementById("todo-input");
    const inputValue = input.value.trim();

    if (inputValue === "") return; // Prevent empty input

    const listItem = document.createElement("li");
    listItem.textContent = inputValue;

    listItem.addEventListener("click", function() {
        listItem.classList.toggle("completed"); // Mark item as completed
    });

    document.getElementById("todo-list").appendChild(listItem);
    input.value = ""; // Clear input field
});