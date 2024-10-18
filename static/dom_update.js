const data = [
    {id: 7, label: "Option Seven"},
    {id: 8, label: "Option Eight"},
    {id: 9, label: "Option Nine"},
];

const sel = document.getElementById('select');

for (let option of data) {
    const newNode = document.createElement('option');
    newNode.value = option.id;
    newNode.innerHTML = option.label;

    sel.append(newNode);
}