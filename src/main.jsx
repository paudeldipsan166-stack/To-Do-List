import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Shared stylesheet (Vite bundles this automatically)
import './style.css';

// Root React component (the "traffic controller" for our app)
import App from './App.jsx';

// Find <div id="root"> in index.html and render <App /> inside it
createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
    </StrictMode>
);
