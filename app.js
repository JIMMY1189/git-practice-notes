const input = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("noteList");

addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (!text) return;
  const li = document.createElement("li");
  li.textContent = text;
  list.appendChild(li);
  input.value = "";
});