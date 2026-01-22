const notesContainer = document.getElementById("notesContainer");
const noteInput = document.getElementById("noteInput");
const noteColor = document.getElementById("noteColor");

function addNote() {
  const text = noteInput.value.trim();
  const color = noteColor.value;
  if (!text) return;

  const note = document.createElement("div");
  note.className = "note";
  note.style.background = color;

  const content = document.createElement("div");
  content.textContent = text;

  const dateTime = document.createElement("div");
  dateTime.className = "datetime";
  const now = new Date();
  dateTime.textContent = now.toLocaleString();

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.innerHTML = "❌";
  deleteBtn.onclick = () => {
    note.style.transition = "all 0.5s ease";
    note.style.transform = "translateY(100px)";
    note.style.opacity = "0";
    setTimeout(() => note.remove(), 500);
  };

  note.ondblclick = () => {
    const newText = prompt("Edit your note:", content.textContent);
    if (newText !== null) {
      content.textContent = newText;
    }
  };

  note.appendChild(deleteBtn);
  note.appendChild(content);
  note.appendChild(dateTime);
  notesContainer.appendChild(note);
  noteInput.value = "";
}
