import React from 'react';
import './QuoteBox.css';

const QuoteBox = ({ quote, onNewQuote }) => {
    return (
        <div id="quote-box">
            <p id="text">"{quote.text}"</p>
            <p id="author">— {quote.author}</p>
            <button id="new-quote" onClick={onNewQuote}>
                Новая цитата
            </button>
        </div>
    );
};

export default QuoteBox;