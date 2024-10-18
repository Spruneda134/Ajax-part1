// bad retrieve
const showData = (data) => {
    document.getElementById('display_text').innerText = data;
    document.getElementById('display_html').innerHTML = data;   
}

// retrieve
document.getElementById("retrieve").addEventListener('click', async () => {
    console.log("hi");
    hideError();
    const response = await fetch('/stuff.txt');
    console.log(response);
    const data = await response.text();
    console.log(data);
    showData(data);
});

const showError = (msg) => {
    document.getElementById('error_msg').innerText = msg;
    document.getElementById('error_msg').style.display = 'block';   
}

const hideError = () => {
    document.getElementById('error_msg').style.display = 'none';   
}

hideError();

document.getElementById("bad_retrieve").addEventListener('click', async () => {
    console.log("hi");
    hideError();
    showData("Pending...");
    try {
        const response = await fetch('/stuffz.txt');
        if (response.ok) {
            const data = await response.text();
            showData(data);
        } else {
            showError(response.statusText);
        }
    } catch(e) {
        showError("Network crapped out");
        console.log(e);
    }
});

// retrieve json
document.getElementById("retrieve_json").addEventListener('click', async () => {
    hideError();
    try {
        const response = await fetch('/quotes');
        if (response.ok) {
            const data = await response.json();
            console.log(data);
        } else {
            showError(response.statusText);
        }
    } catch (e) {
        showError("Network crapped out");
        console.error(e);
    }
});