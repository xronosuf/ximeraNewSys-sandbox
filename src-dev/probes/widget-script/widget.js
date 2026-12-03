const script = document.currentScript;
const target = document.getElementById(script.dataset.target);
if (target) target.textContent = 'LOCALWIDGET';
