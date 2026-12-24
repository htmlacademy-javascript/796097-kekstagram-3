const EFFECTS = {
  none: {
    name: 'none',
    style: 'none',
    min: 0,
    max: 100,
    step: 1,
    unit: '',
  },
  chrome: {
    name: 'chrome',
    style: 'grayscale',
    min: 0,
    max: 1,
    step: 0.1,
    unit: '',
  },
  sepia: {
    name: 'sepia',
    style: 'sepia',
    min: 0,
    max: 1,
    step: 0.1,
    unit: '',
  },
  marvin: {
    name: 'marvin',
    style: 'invert',
    min: 0,
    max: 100,
    step: 1,
    unit: '%',
  },
  phobos: {
    name: 'phobos',
    style: 'blur',
    min: 0,
    max: 3,
    step: 0.1,
    unit: 'px',
  },
  heat: {
    name: 'heat',
    style: 'brightness',
    min: 1,
    max: 3,
    step: 0.1,
    unit: '',
  },
};

const DEFAULT_EFFECT = EFFECTS.none;
let chosenEffect = DEFAULT_EFFECT;

const effectLevelContainerElement = document.querySelector('.img-upload__effect-level');
const effectsListElement = document.querySelector('.effects__list');
const effectLevelInputElement = document.querySelector('.effect-level__value');
const sliderElement = document.querySelector('.effect-level__slider');
const imagePreviewElement = document.querySelector('.img-upload__preview img');

const isDefault = () => chosenEffect === DEFAULT_EFFECT;

const showSlider = () => {
  effectLevelContainerElement.classList.remove('hidden');
};

const hideSlider = () => {
  effectLevelContainerElement.classList.add('hidden');
};

const updateSlider = () => {
  sliderElement.noUiSlider.updateOptions({
    range: {
      min: chosenEffect.min,
      max: chosenEffect.max,
    },
    step: chosenEffect.step,
    start: chosenEffect.max,
  });

  if (isDefault()) {
    hideSlider();
  } else {
    showSlider();
  }
};

const onEffectsListChange = (evt) => {
  if (!evt.target.classList.contains('effects__radio')) {
    return;
  }
  chosenEffect = EFFECTS[evt.target.value];
  imagePreviewElement.className = `effects__preview--${chosenEffect.name}`;
  updateSlider();
};

const onSliderUpdate = () => {
  const sliderValue = sliderElement.noUiSlider.get();
  effectLevelInputElement.value = sliderValue;

  if (isDefault()) {
    imagePreviewElement.style.filter = DEFAULT_EFFECT.style;
  } else {
    imagePreviewElement.style.filter = `${chosenEffect.style}(${sliderValue}${chosenEffect.unit})`;
  }
};

const resetEffects = () => {
  chosenEffect = DEFAULT_EFFECT;
  updateSlider();
};

const initEffects = () => {
  noUiSlider.create(sliderElement, {
    range: {
      min: DEFAULT_EFFECT.min,
      max: DEFAULT_EFFECT.max,
    },
    start: DEFAULT_EFFECT.max,
    step: DEFAULT_EFFECT.step,
    connect: 'lower',
    format: {
      to: (value) => (Number.isInteger(value) ? value.toFixed(0) : value.toFixed(1)),
      from: (value) => parseFloat(value),
    },
  });

  hideSlider();

  effectsListElement.addEventListener('change', onEffectsListChange);
  sliderElement.noUiSlider.on('update', onSliderUpdate);
};

export { initEffects, resetEffects };
