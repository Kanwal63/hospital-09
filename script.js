// Show specific section on click
function showSection(sectionId) {
  let sections = document.querySelectorAll(".form-section");
  sections.forEach(sec => sec.style.display = "none");

  let active = document.getElementById(sectionId);
  if (active) active.style.display = "block";
}

console.log("Hospital Management System Loaded!");
