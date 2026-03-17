const light = document.querySelectorAll('div');
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const trafficLight = async () => {
  for (let i = 0; i <= 1; i++) {
    light[0].classList.add('red');
    await wait(3000);
    if (i == 1) {
      break;
    }
    light[0].classList.remove('red');
    light[1].classList.add('yellow');
    await wait(2000);
    light[1].classList.remove('yellow');
    light[2].classList.add('green');
    await wait(3000);
    light[2].classList.remove('green');
  }
};
trafficLight();
