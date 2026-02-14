let books = [];
let page = 1;

fetch('books.json')
    .then(res => res.json())
    .then(data => {
        books = data;
        show();
    });

function show() {
    const rightBook = books[page - 1];
    
    document.getElementById('left-content').innerHTML = '';
    
    document.getElementById('right-content').innerHTML = `
        <h2>${rightBook.title}</h2>
        <p><strong>Author:</strong> ${rightBook.author}</p>
        <p><strong>Year:</strong> ${rightBook.published_year}</p>
        <p><strong>Genre:</strong> ${rightBook.genre}</p>
    `;
    
    document.getElementById('left-page-num').textContent = '';
    document.getElementById('right-page-num').textContent = `${page} of ${books.length}`;
}

function nextPage() {
    if (page < books.length) {
        document.querySelector('.page-right').classList.add('flip-right');
        setTimeout(() => {
            page++;
            show();
            document.querySelector('.page-right').classList.remove('flip-right');
        }, 300);
    }
}

function prevPage() {
    if (page > 1) {
        document.querySelector('.page-left').classList.add('flip-left');
        setTimeout(() => {
            page--;
            show();
            document.querySelector('.page-left').classList.remove('flip-left');
        }, 300);
    }
}