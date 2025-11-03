function openModal(title, description) {
  document.getElementById("modal-title").innerText = title;
  document.getElementById("modal-text").innerText = description;
  document.getElementById("modal").style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

// Fecha o modal clicando fora
window.onclick = function(e) {
  if (e.target == document.getElementById("modal")) {
    closeModal();
  }
}
//form
