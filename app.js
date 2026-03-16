const $ = (selector) => document.querySelector(selector);

const form = $('#formPerfil');
const nameInput = $('#nameInput');
const age = $('#ageInput');
const career = $('#careerSelect');
const btn = $('#submitBtn');

const title = $('#profileTitle');
const text = $('#profileText');
const message = $('#msg');

const grupo = $('#groupNumber');
const code = $('#code');

grupo.textContent = '1';
code.textContent = '12345';

function init(){
    btn.addEventListener('click', handdleSubmit);
}

init();

renderEmptyProfile();

function handdleSubmit(event){
    event.preventDefault();

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const name1 = nameInput.value;
    const ageValue = age.value;
    const careerValue = career.value;

    renderProfile(name1, ageValue, careerValue);
    showMessage("Perfil creado con éxito.");
}

function renderEmptyProfile(){
    title.textContent = "Aún no hay perfil";
    text.textContent = "";
    message.textContent = "";
}

function renderProfile(name1, ageValue, careerValue){
    title.textContent = "Perfil de: " + name1;
    text.textContent = "Edad: " + ageValue + " | Carrera: " + careerValue;
}

function showMessage(msg){
    message.textContent = msg;
}

