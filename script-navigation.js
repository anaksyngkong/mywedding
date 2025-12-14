function showSubPage(id) {
  document.querySelectorAll(".subpage")
    .forEach(p => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  render();
}
