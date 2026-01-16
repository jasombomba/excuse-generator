// const fetch = require('node-fetch');
const quoteContainer = document.getElementById('quote-container');
const quoteText = document.getElementById('quote');
const authorText = document.getElementById('author');
const twitterButton = document.getElementById('twitter');
const newQuoteButton = document.getElementById('new-quote');
const loader = document.getElementById('loader');

function showLoadingSpinner() {
    loader.hidden = false;
    quoteContainer.hidden = true;
}

// Hide showLoadingSpinner
function removeLoadingSpinner() {
    if (!loader.hidden) {
        loader.hidden = true;
        quoteContainer.hidden = false;
    }
}


//  Get Quote From API
async function getQuote() {
    showLoadingSpinner();
    // const proxyUrl = 'https://gentle-peak-87928.herokuapp.com/';
    const apiUrl = 'https://naas.isalman.dev/no';
    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        const reason = data.reason;
        console.log(data.reason);

        quoteText.innerText = reason;

        // Stop loader and show the quote
        removeLoadingSpinner();
    } catch (error) {
        getQuote();
        console.error('hoppa', error);
    }

}

// Tweet Quote
function tweetQuote() {
    const quote = quoteText.innerText;
    const author = authorText.innerText;
    const twitterUrl = `https://twitter.com/intent/tweet?text=${quote} - ${author}`;

    window.open(twitterUrl, '_blank')
}

// Event Listeners

newQuoteButton.addEventListener('click', getQuote);
twitterButton.addEventListener('click', tweetQuote);


// On Load
getQuote();