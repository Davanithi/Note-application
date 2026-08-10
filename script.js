// Load notes from Local Storage
let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editIndex = -1;

// Select Elements
const input = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");
const container = document.getElementById("notesContainer");
const search = document.getElementById("search");
const themeBtn = document.getElementById("themeBtn");

// Show notes when page loads
displayNotes();

// Add or Update Note
addBtn.addEventListener("click", function () {

    const text = input.value.trim();

    if (text === "") {
        alert("Please enter a note.");
        return;
    }

    if (editIndex === -1) {
        notes.push(text);
    } else {
        notes[editIndex] = text;
        editIndex = -1;
        addBtn.innerText = "Add Note";
    }

    saveNotes();
    input.value = "";
    displayNotes();

});

// Display Notes
function displayNotes() {

    container.innerHTML = "";

    const keyword = search.value.toLowerCase();

    notes.forEach(function (note, index) {

        if (!note.toLowerCase().includes(keyword)) {
            return;
        }

        const div = document.createElement("div");
        div.className = "note";

        div.innerHTML = `
            <p>${note}</p>

            <button class="edit" onclick="editNote(${index})">
                Edit
            </button>

            <button class="delete" onclick="deleteNote(${index})">
                Delete
            </button>
        `;

        container.appendChild(div);

    });

}

// Search
search.addEventListener("input", displayNotes);

// Edit Note
function editNote(index) {

    input.value = notes[index];
    editIndex = index;
    addBtn.innerText = "Update Note";

}

// Delete Note
function deleteNote(index) {

    if (confirm("Delete this note?")) {

        notes.splice(index, 1);
        saveNotes();
        displayNotes();

    }

}

// Save Notes
function saveNotes() {

    localStorage.setItem("notes", JSON.stringify(notes));

}

// Dark / Light Mode
themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.innerHTML = "☀ Light Mode";
    } else {
        themeBtn.innerHTML = "🌙 Dark Mode";
    }

});