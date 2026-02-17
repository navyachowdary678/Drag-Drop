const dropZone = document.getElementById("drop-zone");
const browseBtn = document.getElementById("browse-btn");
const fileInput = document.getElementById("file-input");

const filePreview = document.getElementById("file-preview");
const previewImg = document.getElementById("preview-img");
const fileNameEl = document.getElementById("file-name");
const fileSizeEl = document.getElementById("file-size");

const uploadBtn = document.getElementById("upload-btn");
const deleteBtn = document.getElementById("delete-btn");

const progressBox = document.getElementById("progress-box");
const progressBar = document.getElementById("progress-bar");

let currentFile = null;

/* Browse button triggers input */
browseBtn.onclick = () => fileInput.click();
fileInput.onchange = () => handleFile(fileInput.files[0]);

/* Drag Events */
dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropZone.classList.add("drag-active");
});

dropZone.addEventListener("dragleave", () => {
    dropZone.classList.remove("drag-active");
});

dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropZone.classList.remove("drag-active");
    handleFile(e.dataTransfer.files[0]);
});

/* File Handler */
function handleFile(file) {
    if (!file) return;
    currentFile = file;

    filePreview.classList.remove("hidden");
    fileNameEl.textContent = "File: " + file.name;
    fileSizeEl.textContent = "Size: " + (file.size / 1024).toFixed(2) + " KB";

    if (file.type.startsWith("image/")) {
        previewImg.src = URL.createObjectURL(file);
        previewImg.classList.remove("hidden");
    } else {
        previewImg.classList.add("hidden");
    }
}

/* Upload Simulation */
uploadBtn.onclick = () => {
    if (!currentFile) return;

    progressBox.classList.remove("hidden");
    progressBar.style.width = "0%";

    let progress = 0;

    const interval = setInterval(() => {
        progress += 2;
        progressBar.style.width = progress + "%";

        if (progress >= 100) {
            clearInterval(interval);
            uploadBtn.textContent = "Uploaded ✔";
            uploadBtn.style.background = "#0aff69";
        }
    }, 60);
};

/* Delete File */
deleteBtn.onclick = () => {
    currentFile = null;
    filePreview.classList.add("hidden");
    progressBox.classList.add("hidden");

    fileInput.value = "";
    progressBar.style.width = "0%";

    uploadBtn.textContent = "Upload";
    uploadBtn.style.background = "#15e680";
};
