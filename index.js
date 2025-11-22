// Variables =>
const add = document.querySelector(".main__down-button"); // <= it's 'button' for adding.
const clear = document.querySelector(".main__down-clear"); // <= it's 'button' to clear all tasks.
// ##########
const titleGet = document.querySelector(".main__up-input"); // <= there we'll get 'title' for task.
const taskGet = document.querySelector(".main__down-input"); // <= there we'll get 'text' for task.
// ##########
const resultConsole = document.querySelector(".main__right-box"); // <= there we'll get 'container' for result.
// ##########
const title = document.querySelector(".head__title");
// ##########
// Events
add.addEventListener("click", (addEvent) => {
  // Getting values of variables =>
  titleGetValue = titleGet.value.trim();
  taskGetValue = taskGet.value.trim();

  if (titleGetValue && taskGetValue) {
    // Prepaired values =>
    const date = document.createElement("div");
    date.setAttribute("class", "main__date-result");
    date.innerHTML = `2025 <i class="main__right-icon ri-calendar-schedule-fill"></i>`;
    const edit = document.createElement("div");
    edit.setAttribute("class", "main__edit-result");
    edit.innerHTML = `edit <i class="main__right-icon ri-edit-2-fill"></i>`;
    const remove = document.createElement("div");
    remove.setAttribute("class", "main__remove-result");
    remove.innerHTML = `remove <i class="main__right-icon ri-delete-bin-2-fill"></i>`;

    // Creating Title for Task =>
    const resultTitle = document.createElement("h3");
    resultTitle.setAttribute("class", "main__resultTitle");
    resultTitle.textContent = `${titleGetValue}`;

    // Creating Text for Task =>
    const resultText = document.createElement("p");
    resultText.setAttribute("class", "main__resultText");
    resultText.textContent = `${taskGetValue}`;

    // Creating Container for Task =>
    const resultContainer = document.createElement("div");
    resultContainer.setAttribute("class", "main__result");

    // Adding all creatings to the container =>
    resultContainer.append(resultTitle, resultText, date, edit, remove); // <= Adding results to the container.
    resultConsole.append(resultContainer); // <= Adding container to the console.

    titleGet.value = "";
    taskGet.value = "";

    remove.addEventListener("click", (removeEvent) => {
      resultContainer.remove();
    });
  } else {
    alert("Empty!");
  }
});

clear.addEventListener("click", (clearEvent) => {
  resultConsole.innerHTML = "";
});
