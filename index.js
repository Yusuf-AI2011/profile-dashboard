// Variables =>
const add = document.querySelector(".main__down-button"); // <= it's 'button' for adding.
const clear = document.querySelector(".main__down-clear"); // <= it's 'button' to clear all tasks.
const titleGet = document.querySelector(".main__up-input"); // <= there we'll get 'title' for task.
const taskGet = document.querySelector(".main__down-input"); // <= there we'll get 'text' for task.
const resultConsole = document.querySelector(".main__right-box"); // <= there we'll get 'container' for result.
const title = document.querySelector(".head__title");
const button1 = document.querySelector(".main__right-button1");
const button2 = document.querySelector(".main__right-button2");
const button3 = document.querySelector(".main__right-button3");
let taskLevel = null;
const button = document.querySelector(".first-button");
const input1 = document.querySelector(".first-input1");
const input2 = document.querySelector(".first-input2");
const button1Array = [];
const button2Array = [];
const button3Array = [];
const buttonEasy = document.querySelector(".main__right-buttonEasy");
const buttonMedium = document.querySelector(".main__right-buttonMedium");
const buttonHard = document.querySelector(".main__right-buttonHard");
const body = document.getElementsByTagName("body");
const wrapper = document.querySelector(".wrapper");
const first = document.querySelector(".first");
// Events

add.addEventListener("click", (addEvent) => {
  addEvent.preventDefault();
  // Getting values of variables =>
  titleGetValue = titleGet.value.trim();
  taskGetValue = taskGet.value.trim();

  const level = document.createElement("div");
  level.setAttribute("class", "main__level-result");

  button1.addEventListener("click", () => {
    taskLevel = "Easy";
  });

  button2.addEventListener("click", () => {
    taskLevel = "Medium";
  });

  button3.addEventListener("click", () => {
    taskLevel = "Hard";
  });

  if (titleGetValue && taskGetValue && taskLevel) {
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

    // Creating value level div =>
    level.textContent = `${taskLevel}`;

    // Creating object of informations =>
    const resultObject = {
      title: resultTitle,
      text: resultText,
      date: date,
      edit: edit,
      remove: remove,
      level: level,
    };

    // Creating variables for object values =>
    const objectTitle = resultObject.title;
    const objectText  = resultObject.text;
    const objectDate = resultObject.date;
    const objectEdit = resultObject.edit;
    const objectRemove = resultObject.remove;
    const objectLevel = resultObject.level;

    // Adding all creatings to the container =>
    resultContainer.append(objectTitle, objectText, objectDate, objectEdit, objectRemove, objectLevel); // <= Adding results to the container.
    resultConsole.append(resultContainer); // <= Adding container to the console.

    titleGet.value = "";
    taskGet.value = "";
    taskLevel = null;

    buttonFunction();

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

button.addEventListener("click", (buttonEvent)=> {
  buttonEvent.preventDefault();
  const input1Value = input1.value.trim();
  const input2Value = input2.value.trim();

  if (!(input1Value && input2Value)) {
    alert("Empty!");
    input1.value = "";
    input2.value = "";
  }
  else {
    wrapper.style.cssText =  `
      display: flex;
    `;
    first.style.cssText = `
      display: none;
    `;
    body.style.cssText = `
      background-color: #ffffff;
    `;
  }

});

// Functions
function buttonFunction() {
  buttonEasy.addEventListener("click", (button1Event) => {
    if (taskLevel == "Easy") {
      button1Array.unshift(resultContainer);
    }
    resultConsole.innerHTML = "";
    resultConsole.append(button1Array);
  });

  buttonMedium.addEventListener("click", (button2Event) => {
    if (taskLevel == "Medium") {
      button2Array.unshift(resultContainer);
    }
    resultConsole.innerHTML = "";
    resultConsole.append(button2Array);
  });

  buttonHard.addEventListener("click", (button3Event) => {
    if (taskLevel == "Hard") {
      button3Array.unshift(resultContainer);
    }
    resultConsole.innerHTML = "";
    resultConsole.append(button3Array);
  });
}

// const object = {
//   ism: "Yusuf",
//   age: 14,
//   address: "Tashkent",
// };

// console.log(object);

// delete object.ism;

// console.log(object);
