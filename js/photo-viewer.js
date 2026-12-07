const COMMENTS_STEP = 5;

const picturesConteiner = document.querySelector('.pictures');
const bigPictureModal = document.querySelector('.big-picture');
const bigPictureImg = bigPictureModal.querySelector('.big-picture__img img');
const likesCount = bigPictureModal.querySelector('.likes-count');
const socialCaption = bigPictureModal.querySelector('.social__caption');
const cancelButton = bigPictureModal.querySelector('.big-picture__cancel');

const commentsConteiner = bigPictureModal.querySelector('.social__comments');
const commentShownCount = bigPictureModal.querySelector('.social__comment-shown-count');
const commentTotalCount = bigPictureModal.querySelector('.social__comment-total-count');
const commentLoadButton = bigPictureModal.querySelector('.social__comments-loader');

let shownCommentCounter = 0;

let allPhotos = [];
let currentComments = [];

const closeModal = () => {
  bigPictureModal.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  cancelButton.removeEventListener('click', onCloseButtonClick);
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
  commentsConteiner.appendChild(newComment);
};

//загружаем кооменты из массива и тутже с помощью createComment создаём эти комменты по до 5 штук за раз, пока в массиве ещё существуют несозданные комменты
const loadComments = () => {
  const numberOfcommentInStart = shownCommentCounter;
  //пока i меньше пяти и комментарий с индексом i существует, создаем комменты
  for (let i = shownCommentCounter; i < COMMENTS_STEP + numberOfcommentInStart && currentComments[i]; i++) {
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
  commentsConteiner.replaceChildren();
  currentComments = allComments;

  loadComments();
};

const onPictureClick = (evt) => {
  const pictureElement = evt.target.closest('.picture');

  if (pictureElement) {
    evt.preventDefault();
    const pictureId = Number(pictureElement.dataset.photoElementId);
    const { url, likes, comments, description } = allPhotos[pictureId];

    //Отрисовка картинки, количества лайков, описания в модльном окне
    bigPictureImg.src = url;
    likesCount.textContent = likes;
    socialCaption.textContent = description;

    //Отрисовка первых комментов
    showComments(comments);

    //навешиваем обработчики на кнопку закрыть и кнопку экскейп; на кнопку загрузки комментариев "Загрузить ещё"
    cancelButton.addEventListener('click', onCloseButtonClick);
    document.addEventListener('keydown', onDocumentKeydown);
    commentLoadButton.addEventListener('click', onLoadMoreComments);

    bigPictureModal.classList.remove('hidden');
    document.body.classList.add('modal-open');
  }
};


const gallery = (photos) => {
  allPhotos = photos;
  picturesConteiner.addEventListener('click', onPictureClick);
};

export { gallery };
