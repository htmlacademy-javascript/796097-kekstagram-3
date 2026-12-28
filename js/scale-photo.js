const DEFAULT_SCALE = 100;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;

const smallerButtonElement = document.querySelector('.scale__control--smaller');
const biggerButtonElement = document.querySelector('.scale__control--bigger');
const scaleControlValueElement = document.querySelector('.scale__control--value');
const imagePreview = document.querySelector('.img-upload__preview img');

const scaleImage = (value) => {
  imagePreview.style.transform = `scale(${value / 100})`;
  scaleControlValueElement.value = `${value}%`;
};

const changeScale = (factor) => {
  const currentValue = parseInt(scaleControlValueElement.value, 10);
  const targetValue = currentValue + SCALE_STEP * factor;
  const clampedValue = Math.min(Math.max(targetValue, MIN_SCALE), MAX_SCALE);

  scaleImage(clampedValue);
};

const onSmallerButtonClick = () => changeScale(-1);
const onBiggerButtonClick = () => changeScale(1);

const resetScale = () => scaleImage(DEFAULT_SCALE);

const initScale = () => {
  scaleControlValueElement.readOnly = true;
  resetScale();
  smallerButtonElement.addEventListener('click', onSmallerButtonClick);
  biggerButtonElement.addEventListener('click', onBiggerButtonClick);
};

export { resetScale, initScale };
