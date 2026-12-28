
import './App.css';
import { useState } from 'react';

import Header from './Header/Header.jsx';
import Content from './Content/Content.jsx';

function App() {
    const [activePage, setActivePage] = useState('home');

    return (
        <>
            <Header
                activePage={activePage}
                setActivePage={setActivePage}
            />

            <Content activePage={activePage} />
        </>
    );
}

export default App;
