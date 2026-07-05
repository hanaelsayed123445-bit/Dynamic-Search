let proudects = [
    'Red' ,
    'Brown',
    'White',
    'Yellow',
    'Green',
    'Black',
    'Pink',
    'Purple',
    'Orange',
    'Gray'
];

let search = document.getElementById('Search');
let list = document.getElementById('list');


function renderproudects(items) {
        list.innerHTML = "";
        items.forEach( proudect => {
            let li = document.createElement("li");
            li.textContent = proudect;
            list.appendChild(li);
        })

}
renderproudects(proudects);

search.onkeyup = function () {
    let value = search.value.toLowerCase();

    let filtered = proudects.filter(proudect =>
        proudect.toLocaleLowerCase().includes(value)
    )

    renderproudects(filtered);
};