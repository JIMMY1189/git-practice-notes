const input = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("noteList");

addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (!text) return;

  const li = document.createElement("li");
  li.textContent = text;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.style.marginLeft = "8px";

  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  list.appendChild(li);
  input.value = "";

  input.value = "";
  input.focus();
});