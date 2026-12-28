import { resetScale } from './scale-photo.js';
import { resetEffects } from './effect-photo.js';

const MAX_HASHTAG_COUNT = 5;
const MAX_COMMENT_LENGTH = 140;
const VALID_SYMBOLS = /^#[a-zа-яё0-9]{1,19}$/i;

const ErrorText = {
  INVALID_COUNT: `Максимум ${MAX_HASHTAG_COUNT} хэштегов`,
  NOT_UNIQUE: 'Хэштеги должны быть уникальными',
  INVALID_PATTERN: 'Неверный формат хэштега. Максимальная длина 20 символов. Пример правильного: #food25',
  INVALID_COMMENT: `Длина комментария не может составлять больше ${MAX_COMMENT_LENGTH} символов`,
};

//Элементы страницы
const uploadImageElement = document.querySelector('.img-upload__input');
const closeButtonElement = document.querySelector('.img-upload__cancel');
const overlayElement = document.querySelector('.img-upload__overlay');
const bodyElement = document.querySelector('body');
const formElement = document.querySelector('.img-upload__form');
const hashtagFieldElement = document.querySelector('.text__hashtags');
const commentFieldElement = formElement.querySelector('.text__description');

//Пристина
const pristine = new Pristine(formElement, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error',
}, false);

//вычленение тегов без пробелов
const normalizeTags = (tagString) => tagString.trim().split(' ').filter((tag) => Boolean(tag.length));
//проврека на валидность каждого тега
const hasValidTags = (value) => normalizeTags(value).every((tag) => VALID_SYMBOLS.test(tag));
//проверка на колличество не больше 5 тегов
const hasValidCount = (value) => normalizeTags(value).length <= MAX_HASHTAG_COUNT;
//проверка на уникальность тегов
const hasUniqueTags = (value) => {
  const lowerCaseTags = normalizeTags(value).map((tag) => tag.toLowerCase());
  return lowerCaseTags.length === new Set(lowerCaseTags).size;
};
//проверка коммента
const hasValidComment = (value) => value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(hashtagFieldElement, hasValidCount, ErrorText.INVALID_COUNT);
pristine.addValidator(hashtagFieldElement, hasUniqueTags, ErrorText.NOT_UNIQUE);
pristine.addValidator(hashtagFieldElement, hasValidTags, ErrorText.INVALID_PATTERN);
pristine.addValidator(commentFieldElement, hasValidComment, ErrorText.INVALID_COMMENT);

//не даёт закрыть если фокус на текстовом поле
const isTextFieldFocused = () =>
  document.activeElement === hashtagFieldElement ||
  document.activeElement === commentFieldElement;

//Снимает обработчики событий, скрывает модалку, сбрасывает поля формы
const closeModal = () => {
  overlayElement.classList.add('hidden');
  bodyElement.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  closeButtonElement.removeEventListener('click', onCloseButtonClick);
  formElement.reset();
  pristine.reset();
  resetScale();
  resetEffects();
};

function onCloseButtonClick() {
  closeModal();
}

//закрыть модалку при нажатии кнопки эскейп
function onDocumentKeydown(evt) {
  if (evt.key === 'Escape' && !isTextFieldFocused()) {
    evt.preventDefault();
    closeModal();
  }
}

//Делает видимым модальное окно и навешивает обработчики событий
function onUploadImageChange() {
  overlayElement.classList.remove('hidden');
  bodyElement.classList.add('modal-open');

  closeButtonElement.addEventListener('click', onCloseButtonClick);
  document.addEventListener('keydown', onDocumentKeydown);
}

const uploadPhoto = () => {
  uploadImageElement.addEventListener('change', onUploadImageChange);
  formElement.addEventListener('submit', (evt) => {
    const isValid = pristine.validate();
    if (!isValid) {
      evt.preventDefault();
    }
  });
};

export { uploadPhoto };
