import { generatePhotos } from './mock-generators';
import { renderPictures } from './render-miniaturs';
import { gallery } from './photo-viewer';

const photos = generatePhotos();
renderPictures(photos);
gallery(photos);

//window.console.log(photos);
