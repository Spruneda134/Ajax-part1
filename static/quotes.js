// search on every keystroke

window.addEventListener('DOMContentLoaded', async () => {
    hideError();
});

document.getElementById('search').addEventListener('input', async (event) => {
    const searchTerm = event.target.value;

    const list = document.getElementById('thelist');
    list.innerHTML = '';

    if (searchTerm.trim() === '') {
        return;
    }

    const response = await fetch('/quote_search', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ query: searchTerm })
    });

    const quotes = await response.json();

    quotes.forEach(q => {
        const i = document.createElement('li');
        i.classList.add('list-group-item');
        i.innerText = q.text;
        list.appendChild(i);
    });

});

const hideError = () => {
    document.getElementById('error_msg').style.display = 'none';   
}