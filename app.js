document.addEventListener("DOMContentLoaded", function () {

  console.log("Notes app loaded successfully");
  renderNotes();

  const addButton = document.getElementById("addBtn");
  const textInput = document.getElementById("addTxt");
  const notesContainer = document.getElementById("notes");
  const searchInput = document.getElementById("searchTxt");

  if (!addButton || !textInput) {
    console.error("Add button or text input not found");
    return;
  }

  addButton.addEventListener("click", function () {
    const noteText = textInput.value.trim();

    if (noteText === "") {
      alert("Please write something first!");
      return;
    }

    const storedNotes = localStorage.getItem("notes");
    const notesList = storedNotes ? JSON.parse(storedNotes) : [];

    notesList.push(noteText);
    localStorage.setItem("notes", JSON.stringify(notesList));

    textInput.value = "";
    renderNotes();
  });

  function renderNotes() {
    const storedNotes = localStorage.getItem("notes");
    const notesList = storedNotes ? JSON.parse(storedNotes) : [];

    if (notesList.length === 0) {
      notesContainer.innerHTML = `Nothing to show!`;
      return;
    }

    notesContainer.innerHTML = notesList.map((note, index) => `
      <div class="noteCard card my-2 mx-2" style="width:18rem;">
        <div class="card-body">
          <h5 class="card-title">Note ${index + 1}</h5>
          <p class="card-text">${note}</p>
          <button class="btn btn-danger btn-sm" onclick="removeNote(${index})">
            Delete
          </button>
        </div>
      </div>
    `).join("");
  }

  window.removeNote = function (index) {
    const storedNotes = localStorage.getItem("notes");
    const notesList = storedNotes ? JSON.parse(storedNotes) : [];

    notesList.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notesList));
    renderNotes();
  };

  // Search
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      const query = searchInput.value.toLowerCase();
      const cards = document.getElementsByClassName("noteCard");

      Array.from(cards).forEach(card => {
        const text = card.querySelector("p").innerText.toLowerCase();
        card.style.display = text.includes(query) ? "block" : "none";
      });
    });
  }

});
