const loadBtn = document.querySelector("#loadBtn");
const statusText = document.querySelector("#statusText");
const usersList = document.querySelector("#usersList");

loadBtn.addEventListener("click", async () => {
  statusText.classList.remove("error");
  statusText.textContent = "Загрузка...";
  usersList.innerHTML = "";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();

    statusText.textContent = "Загружено пользователей: " + users.length;

    for (const user of users) {
      const li = document.createElement("li");
      li.textContent = user.name + " - " + user.email;
      usersList.append(li);
    }
  } catch (error) {
    statusText.textContent = "Ошибка сети: не удалось загрузить данные";
    statusText.classList.add("error");
  }
});
