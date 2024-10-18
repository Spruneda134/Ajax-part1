const form = document.getElementById('theform');

document.getElementById('submit').addEventListener('click', async (e) => {
    e.preventDefault();
    console.log('cool');

    //update the interface for the change
    const response = await fetch('/addQuote', {
        method: 'POST', 
        headers: {
            'Content-Type' : 'application/json'
        },
        body: JSON.stringify({
            source: form.source.value,
            speaker: form.speaker.value,
            text: form.text.value
        })
    });

    //deal with the actual return value

});
