
// retrieve immediately on document load
window.addEventListener('DOMContentLoaded', async () => {
    console.log("Document loaded, JavaScript running!");
    
    const response = await fetch('/quotes');
        const quotes = await response.json();
        hideError(); 
        const list = document.getElementById('thelist');

        quotes.forEach(q => {
            const i = document.createElement('li');
            i.className = 'list-group-item';
            i.innerText = q.text;
            list.appendChild(i);
        });
});

const hideError = () => {
    document.getElementById('error_msg').style.display = 'none';   
}