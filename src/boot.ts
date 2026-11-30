import './style.css';
import './page.css';
import { initPage } from './page';

// The reading page comes first and works on its own; the 3D desk loads on top of it.
initPage();

const root = document.documentElement;

function fallback() {
  root.classList.add('no-3d');
  root.classList.remove('locked');
  document.querySelector('#loader')?.remove();
}

function hasWebGL2() {
  try {
    return !!document.createElement('canvas').getContext('webgl2');
  } catch {
    return false;
  }
}

if (hasWebGL2()) {
  import('./main').catch((err) => {
    console.error(err);
    fallback();
  });
} else {
  fallback();
}
