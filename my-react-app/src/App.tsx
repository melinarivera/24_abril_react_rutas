import React from 'react';
import './styles/App.css';
import ContactForm from './components/ContactForm';

const App: React.FC = () => {
    return (
        <div className="App">
            <main className="app-content">
                <h1>Mi aplicación React</h1>
                <ContactForm />
            </main>
        </div>
    );
};

export default App;