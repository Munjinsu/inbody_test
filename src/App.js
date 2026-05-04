import React from 'react';
import RootRoutes from './routes';

import './App.css';
import './index.css';
import './assets/font/font.css';
import './assets/css/common.css';
import './assets/css/accessibility.css';

function App() {
    return (
        <React.StrictMode>
            <RootRoutes />
        </React.StrictMode>
    );
}

export default App;