const COMMENTS_STEP = 5;

const picturesContainerElement = document.querySelector('.pictures');
const bigPictureModalElement = document.querySelector('.big-picture');
const bigPictureImgElement = bigPictureModalElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureModalElement.querySelector('.likes-count');
const socialCaptionElement = bigPictureModalElement.querySelector('.social__caption');
const cancelButtonElement = bigPictureModalElement.querySelector('.big-picture__cancel');

const commentsContainer = bigPictureModalElement.querySelector('.social__comments');
const commentShownCount = bigPictureModalElement.querySelector('.social__comment-shown-count');
const commentTotalCount = bigPictureModalElement.querySelector('.social__comment-total-count');
const commentLoadButton = bigPictureModalElement.querySelector('.social__comments-loader');

let shownCommentCounter = 0;

let allPhotos = [];
let currentComments = [];

const closeModal = () => {
  bigPictureModalElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  cancelButtonElement.removeEventListener('click', onCloseButtonClick);
  //commentLoadButton.removeEventListener('click', onLoadMoreComments);
};

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closeModal();
  }
}

function onCloseButtonClick() {
  closeModal();
}

//создаём комменты и тутже добавляем их в DOM
const createComment = (comment) => {
  const newComment = document.createElement('li');
  const commentImg = document.createElement('img');
  const commentText = document.createElement('p');

  newComment.classList.add('social__comment');
  commentImg.classList.add('social__picture');
  commentText.classList.add('social__text');

  commentImg.src = comment.avatar;
  commentImg.alt = comment.name;
  commentText.textContent = comment.message;

  newComment.appendChild(commentImg);
  newComment.appendChild(commentText);
  commentsContainer.appendChild(newComment);
};

//загружаем кооменты из массива и тутже с помощью createComment создаём эти комменты по до 5 штук за раз, пока в массиве ещё существуют несозданные комменты
const loadComments = () => {
  const numberOfCommentInStart = shownCommentCounter;
  //пока i меньше пяти и комментарий с индексом i существует, создаем комменты
  for (let i = shownCommentCounter; i < COMMENTS_STEP + numberOfCommentInStart && currentComments[i]; i++) {
    createComment(currentComments[i]);
    shownCommentCounter++;
  }
  //обновляем счетчик показанных комментсов
  commentShownCount.textContent = shownCommentCounter;
  if (shownCommentCounter === currentComments.length) {
    window.console.log('комментсы кончилися');
    commentLoadButton.classList.add('hidden');
  }
};

//вызов загрузки комментов для обработчика событий на кнопке "Загрузить комментарии"
function onLoadMoreComments() {
  loadComments();
}

//удаляем старые комменты из модального окна, загружаем первые комменты в колличестве до пяти штук
const showComments = (allComments) => {
  const numberOfComments = allComments.length;
  commentLoadButton.classList.remove('hidden');
  commentTotalCount.textContent = numberOfComments;
  shownCommentCounter = 0;
  commentsContainer.replaceChildren();
  currentComments = allComments;

  loadComments();
};

const onPictureClick = (evt) => {
  const pictureElement = evt.target.closest('.picture');

  if (pictureElement) {
    evt.preventDefault();
    const pictureId = Number(pictureElement.dataset.photoElementId);
    //window.console.log(pictureElement);
    const { url, likes, comments, description } = allPhotos[pictureId];

    //Отрисовка картинки, количества лайков, описания в модльном окне
    bigPictureImgElement.src = url;
    likesCountElement.textContent = likes;
    socialCaptionElement.textContent = description;

    //Отрисовка первых комментов
    showComments(comments);

    //навешиваем обработчики на кнопку закрыть и кнопку экскейп; на кнопку загрузки комментариев "Загрузить ещё"
    cancelButtonElement.addEventListener('click', onCloseButtonClick);
    document.addEventListener('keydown', onDocumentKeydown);
    commentLoadButton.addEventListener('click', onLoadMoreComments);

    bigPictureModalElement.classList.remove('hidden');
    document.body.classList.add('modal-open');
  }
};


const gallery = (photos) => {
  allPhotos = photos;
  picturesContainerElement.addEventListener('click', onPictureClick);
};

export { gallery };
