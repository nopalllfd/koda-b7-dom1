const body = document.body;

const title = document.createElement('h1');
title.innerText = 'Form Survey Perokok';
body.appendChild(title);

const br = document.createElement('br');

const form = document.createElement('form');

const wrapper1 = document.createElement('div');
const nameLabel = document.createElement('label');
nameLabel.setAttribute('for', 'name');
nameLabel.innerText = 'Nama : ';
const nameInput = document.createElement('input');
nameInput.setAttribute('placeholder', 'Masukkan Nama...');
nameInput.setAttribute('type', 'text');
nameInput.setAttribute('id', 'name');
wrapper1.append(nameLabel, nameInput);

const wrapper2 = document.createElement('div');
const ageLabel = document.createElement('label');
ageLabel.setAttribute('for', 'age');
ageLabel.innerText = 'Umur : ';
const ageInput = document.createElement('input');
ageInput.setAttribute('placeholder', 'Masukkan Umur...');
ageInput.setAttribute('type', 'number');
ageInput.setAttribute('id', 'age');
wrapper2.append(ageLabel, ageInput);

const wrapper3 = document.createElement('div');
const genderLabel = document.createElement('label');
genderLabel.innerText = 'Jenis kelamin : ';
const radioMan = document.createElement('input');
radioMan.setAttribute('name', 'gender');
radioMan.setAttribute('type', 'radio');
radioMan.setAttribute('id', 'M');
const labelMan = document.createElement('label');
labelMan.setAttribute('for', 'M');
labelMan.innerText = 'Laki-laki';
const radioWoman = document.createElement('input');
radioWoman.setAttribute('name', 'gender');
radioWoman.setAttribute('type', 'radio');
radioWoman.setAttribute('id', 'W');
const labelWoman = document.createElement('label');
labelWoman.setAttribute('for', 'W');
labelWoman.innerText = 'Perempuan';

wrapper3.append(genderLabel, br, radioMan, labelMan, radioWoman, labelWoman);

const wrapper4 = document.createElement('div');
const isSmokerLabel = document.createElement('label');
isSmokerLabel.innerText = 'Apakah anda seorang perokok?';

wrapper4.append(isSmokerLabel);

form.append(wrapper1, wrapper2, wrapper3, wrapper4);

body.append(title, form);
