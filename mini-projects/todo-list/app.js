const input = document.getElementById("task");
const list = document.getElementById("tasks");

document.getElementById("add").onclick = () => {
  if (input.value.trim() !== "") {
    const li = document.createElement("li");
    li.textContent = input.value;
    list.append(li);
    input.value = "";
  }
};
