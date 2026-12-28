import { generatePhotos } from './mock-generators.js';
import { renderPictures } from './render-miniaturs.js';
import { gallery } from './photo-viewer.js';
import { uploadPhoto } from './form-validator.js';
import { initScale } from './scale-photo.js';
import { initEffects } from './effect-photo.js';

const photos = generatePhotos();
renderPictures(photos);
gallery(photos);
uploadPhoto();
initScale();
initEffects();
