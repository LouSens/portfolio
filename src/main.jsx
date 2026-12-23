import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './styles/show.css';
import './styles/case.css';

const root = document.getElementById('root');
const app = <React.StrictMode><App /></React.StrictMode>;
// The build writes the page into index.html (scripts/prerender.mjs); while developing the root is empty
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
