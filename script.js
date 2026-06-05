/* ===================== SCRIPT.JS ===================== */
function showPage(page){
  let sections = document.querySelectorAll('section');
  sections.forEach(sec => sec.classList.remove('active'));
  document.getElementById(page).classList.add('active');
}