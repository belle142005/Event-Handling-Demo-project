const output = document.getElementById('output');
const clickBtn = document.getElementById('clickBtn');
const textInput = document.getElementById('textInput');
const hoverBox = document.getElementById('hoverBox');
const lastKeyDisplay = document.getElementById('lastKey');
const demoForm = document.getElementById('demoForm');
const formInput = document.getElementById('formInput');

clickBtn.addEventListener('click', () => {
    output.innerText = "Button was clicked!";
});

textInput.addEventListener('input', (e) => {
    output.innerText = `Typing: ${e.target.value}`;
});

textInput.addEventListener('change', (e) => {
    alert(`Input finalized: ${e.target.value}`);
});

demoForm.addEventListener('submit', (e) => {
    e.preventDefault(); 
    output.innerText = "Form submitted successfully!";
});

document.addEventListener('keyup', (e) => {
    lastKeyDisplay.innerText = e.key;
});

hoverBox.addEventListener('mouseover', () => {
    hoverBox.style.backgroundColor = "#ffeeba";
    output.innerText = "Mouse entered the box!";
});

hoverBox.addEventListener('mouseout', () => {
    hoverBox.style.backgroundColor = "transparent";
    output.innerText = "Mouse left the box!";
});

formInput.addEventListener('focus', () => {
    formInput.classList.add('highlight');
    output.innerText = "Input is focused...";
});

formInput.addEventListener('blur', () => {
    formInput.classList.remove('highlight');
    output.innerText = "Input lost focus.";
});
