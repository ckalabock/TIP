import React, { useState } from 'react';
import { quotes } from './data/quotes';
import QuoteBox from './components/QuoteBox';
import './App.css';

function App() {
    const [currentQuote, setCurrentQuote] = useState(quotes[0]);

    // Функция для выбора случайной цитаты
    const getRandomQuote = () => {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        setCurrentQuote(quotes[randomIndex]);
    };

    return (
        <div className="App">
            <h1>Генератор случайных цитат</h1>
            <QuoteBox quote={currentQuote} onNewQuote={getRandomQuote} />
        </div>
    );
}

export default App;