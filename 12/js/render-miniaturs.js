const templatePictureElement = document.querySelector('#picture').content.querySelector('.picture');
const picturesContainerElement = document.querySelector('.pictures');
const picturesSaveElement = document.createDocumentFragment();

const renderPictures = (incommingPhotos) => {
  incommingPhotos.forEach(({ url, description, likes, comments, id }) => {
    const newPhotoElement = templatePictureElement.cloneNode(true);
    const photoImgElement = newPhotoElement.querySelector('.picture__img');

    photoImgElement.src = url;
    photoImgElement.alt = description;
    newPhotoElement.querySelector('.picture__comments').textContent = comments.length;
    newPhotoElement.querySelector('.picture__likes').textContent = likes;
    //присваиваю миниатюре photoElementId с нуля, что бы при отрисовке полного изображения брать данные из массива по номеру id
    newPhotoElement.dataset.photoElementId = id - 1;
    picturesSaveElement.append(newPhotoElement);
  });
  picturesContainerElement.append(picturesSaveElement);
};

export {
  renderPictures
};
