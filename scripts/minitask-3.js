const body = document.body;

const title = document.createElement('h1');
title.innerText = 'Form Survey Perokok';
body.appendChild(title);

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

wrapper3.append(genderLabel, radioMan, labelMan, radioWoman, labelWoman);

const wrapper4 = document.createElement('div');
const isSmokerLabel = document.createElement('label');
isSmokerLabel.innerText = 'Apakah anda seorang perokok?';
const isSmokerSelect = document.createElement('select');
isSmokerSelect.setAttribute('id', 'isPerokok');

const disabledOpt = document.createElement('option');
disabledOpt.setAttribute('disabled', '');
disabledOpt.setAttribute('selected', '');
disabledOpt.innerText = 'Pilih yang sesuai dengan anda';

const yesOpt = document.createElement('option');
yesOpt.innerText = 'Ya';
const noOpt = document.createElement('option');
noOpt.innerText = 'Tidak';

isSmokerSelect.append(disabledOpt, yesOpt, noOpt);

wrapper4.append(isSmokerLabel, isSmokerSelect);

const wrapper5 = document.createElement('div');
const brandLabel = document.createElement('label');
brandLabel.innerText = 'Jika iya, brand roko mana yang dipakai?';
const brands = ['Gudang-garam', 'Sampoerna', 'Dunhill'];

brands.forEach((brand) => {
  const inputBrand = document.createElement('input');
  inputBrand.setAttribute('type', 'checkbox');
  inputBrand.setAttribute('name', 'rokok');
  inputBrand.setAttribute('id', brand);
  inputBrand.setAttribute('value', brand);
  const labelBrand = document.createElement('label');
  labelBrand.setAttribute('for', brand);
  labelBrand.innerText = brand;

  wrapper5.append(inputBrand, labelBrand);
});

wrapper5.prepend(brandLabel);

const wrapper6 = document.createElement('div');
const submitBtn = document.createElement('button');
submitBtn.setAttribute('type', 'submit');
submitBtn.innerText = 'Submit';
wrapper6.append(submitBtn);

form.append(wrapper1, wrapper2, wrapper3, wrapper4, wrapper5, wrapper6);

body.append(title, form);
