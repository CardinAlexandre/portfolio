import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import './style.css';

const root = document.getElementById('root')!;
const app = (
	<StrictMode>
		<App path={window.location.pathname} />
	</StrictMode>
);

// En production la page est déjà générée, en développement elle est vide.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
