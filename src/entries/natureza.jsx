import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import '../legacy/css/index.css';
import '../legacy/css/natureza.css';
import Page from '../pages/natureza.jsx';

// 1) monta o marcado React; 2) só então roda os scripts originais, na mesma ordem do HTML
const root = createRoot(document.getElementById('root'));
flushSync(() => root.render(<Page />));

const scripts = [
  () => import('../legacy/engine.js'),
  () => import('../legacy/field.js'),
  () => import('../legacy/natureza.js'),
  () => import('../legacy/shell.js'),
];
(async () => {
  for (const load of scripts) await load();
})();
