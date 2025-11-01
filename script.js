function uploadNote() {
  const fileInput = document.getElementById("fileInput");
  const notesList = document.getElementById("notesList");

  if (fileInput.files.length > 0) {
    const file = fileInput.files[0];
    const listItem = document.createElement("li");
    listItem.textContent = `📘 ${file.name}`;
    notesList.appendChild(listItem);
    fileInput.value = "";
    alert("Note uploaded successfully!");
  } else {
    alert("Please select a file first.");
  }
}
