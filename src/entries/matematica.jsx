import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import '../legacy/css/index.css';
import '../legacy/css/matematica.css';
import Page from '../pages/matematica.jsx';

// 1) monta o marcado React; 2) só então roda os scripts originais, na mesma ordem do HTML
const root = createRoot(document.getElementById('root'));
flushSync(() => root.render(<Page />));

const scripts = [
  () => import('../legacy/engine.js'),
  () => import('../legacy/field.js'),
  () => import('../legacy/matematica.js'),
  () => import('../legacy/shell.js'),
];
(async () => {
  for (const load of scripts) await load();
})();
