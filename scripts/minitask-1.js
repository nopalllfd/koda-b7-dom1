const clcInput = document.querySelector('input');
const res = document.querySelector('p');

clcInput.onchange = (e) => {
  const val = e.target.value;
  const fahrenheit = (val * 9) / 5 + 32;
  const reamur = (4 / 5) * val;
  const kelvin = val + 273.15;
  res.innerHTML = `Fahrenheit : ${fahrenheit}</br> Reamur: ${reamur}</br> Kelvin : ${kelvin}`;
};

// const input = document.querySelector('input');
// let output = document.querySelector('p');
// const select = document.querySelector('select');

// select.onchange = (event) => {
//   const val = event.target.value;
//   select.onchange = (e) => {
//     let type = e.target.value;
//     if (type == 'celcius') {
//       const fahrenheit = (e * 9) / 5 + 32;
//       const reamur = (4 / 5) * e;
//       const kelvin = e + 273.15;
//       res.textContent = `Fahrenheit : ${fahrenheit}, Reamur: ${reamur}, Kelvin : ${kelvin}`;
//     }
//   };
// };
