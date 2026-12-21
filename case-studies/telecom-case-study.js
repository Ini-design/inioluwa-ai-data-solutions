 
document.addEventListener("DOMContentLoaded", () => {
  // Automatically update the copyright year.
  const yearElement = document.getElementById("case-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});

