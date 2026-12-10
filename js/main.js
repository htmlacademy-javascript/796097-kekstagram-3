import { generatePhotos } from './mock-generators.js';
import { renderPictures } from './render-miniaturs.js';
import { gallery } from './photo-viewer.js';

const photos = generatePhotos();
renderPictures(photos);
gallery(photos);
