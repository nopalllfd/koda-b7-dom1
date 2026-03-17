const body = document.body;
const main = document.createElement('main');

const wrapper1 = document.createElement('section');
wrapper1.classList.add('container');
wrapper1.classList.add('display');

const log = document.createElement('div');
log.innerText = 'R';
log.classList.add('log');

const num = document.createElement('div');
num.innerText = '0';
num.classList.add('num');

wrapper1.append(log, num);

const wrapper2 = document.createElement('div');
wrapper2.classList.add('container');
wrapper2.classList.add('button');

const symbols = ['deg|red', 'x!', '(', ')', '%', 'CE', 'inv', 'sin', 'ln', '7', '8', '9', '/', 'phi', 'cos', 'log', '4', '5', '6', 'x', 'e', 'tan', '√', '1', '2', '3', '-', 'ans', 'exp', 'xʸ', '0', '.', '=', '+'];
symbols.forEach((symbol) => {
  const btn = document.createElement('button');
  btn.classList.add('btn');
  btn.classList.add(symbol);
  btn.innerText = symbol;
  wrapper2.append(btn);
});

main.append(wrapper1, wrapper2);
body.append(main);
