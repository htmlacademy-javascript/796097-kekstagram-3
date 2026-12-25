const DEFAULT_SCALE = 100;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;

const smallerButtonElement = document.querySelector('.scale__control--smaller');
const biggerButtonElement = document.querySelector('.scale__control--bigger');
const scaleControllValueElement = document.querySelector('.scale__control--value');
const imagePreview = document.querySelector('.img-upload__preview img');

const scaleImage = (value) => {
  imagePreview.style.transform = `scale(${value / 100})`;
  scaleControllValueElement.value = `${value}%`;
};

const onScaleControllSmaller = () => {
  const currentValue = parseInt(scaleControllValueElement.value, 10);
  const newValue = Math.max(currentValue - SCALE_STEP, MIN_SCALE);
  scaleImage(newValue);
};

const onScaleControllBigger = () => {
  const currentValue = parseInt(scaleControllValueElement.value, 10);
  const newValue = Math.min(currentValue + SCALE_STEP, MAX_SCALE);
  scaleImage(newValue);
};

const resetScale = () => scaleImage(DEFAULT_SCALE);

const initScale = () => {
  scaleControllValueElement.readOnly = true;
  resetScale();
  smallerButtonElement.addEventListener('click', onScaleControllSmaller);
  biggerButtonElement.addEventListener('click', onScaleControllBigger);
};

initScale();

export { resetScale, initScale };
