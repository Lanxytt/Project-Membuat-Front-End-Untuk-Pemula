// Array untuk menyimpan data buku
let books = [];

// Event ketika halaman selesai dimuat
document.addEventListener('DOMContentLoaded', function() {
    // Load data dari localStorage
    books = loadData();

    // Tampilkan semua buku
    renderBooks();

    // Event listener untuk form tambah buku
    const bookForm = document.getElementById('bookForm');
    bookForm.addEventListener('submit', function(e) {
        e.preventDefault();
        addBook();
    });

    // Event listener untuk form pencarian
    const searchForm = document.getElementById('searchBook');
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        searchBook();
    });

    // Reset pencarian ketika input kosong
    const searchInput = document.getElementById('searchBookTitle');
    searchInput.addEventListener('input', function() {
        if (this.value === '') {
            renderBooks();
        }
    });
});

// Fungsi untuk generate ID unik
function generateId() {
    return +new Date();
}

// Fungsi untuk menambah buku baru
function addBook() {
    const title = document.getElementById('bookFormTitle').value;
    const author = document.getElementById('bookFormAuthor').value;
    const year = parseInt(document.getElementById('bookFormYear').value);
    const isComplete = document.getElementById('bookFormIsComplete').checked;

    const book = {
        id: generateId(),
        title: title,
        author: author,
        year: year,
        isComplete: isComplete
    };

    books.push(book);
    saveData(books);
    renderBooks();

    // Reset form
    document.getElementById('bookForm').reset();

    // Tampilkan notifikasi
    alert('Buku berhasil ditambahkan!');
}

// Fungsi untuk mencari buku berdasarkan ID
function findBookIndex(bookId) {
    return books.findIndex(book => book.id === bookId);
}

// Fungsi untuk memindahkan buku ke rak selesai dibaca
function moveToComplete(bookId) {
    const bookIndex = findBookIndex(bookId);

    if (bookIndex !== -1) {
        books[bookIndex].isComplete = true;
        saveData(books);
        renderBooks();
    }
}

// Fungsi untuk memindahkan buku ke rak belum selesai dibaca
function moveToIncomplete(bookId) {
    const bookIndex = findBookIndex(bookId);

    if (bookIndex !== -1) {
        books[bookIndex].isComplete = false;
        saveData(books);
        renderBooks();
    }
}

// Fungsi untuk menghapus buku
function deleteBook(bookId) {
    const bookIndex = findBookIndex(bookId);

    if (bookIndex !== -1) {
        const book = books[bookIndex];
        const confirmDelete = confirm(`Apakah Anda yakin ingin menghapus buku "${book.title}"?`);

        if (confirmDelete) {
            books.splice(bookIndex, 1);
            saveData(books);
            renderBooks();
            alert('Buku berhasil dihapus!');
        }
    }
}

// Fungsi untuk membuat elemen buku
function createBookElement(book) {
    const bookItem = document.createElement('div');
    bookItem.classList.add('book-item');
    bookItem.setAttribute('data-bookid', book.id);
    bookItem.setAttribute('data-testid', 'bookItem');

    const bookTitle = document.createElement('h3');
    bookTitle.setAttribute('data-testid', 'bookItemTitle');
    bookTitle.textContent = book.title;

    const bookAuthor = document.createElement('p');
    bookAuthor.setAttribute('data-testid', 'bookItemAuthor');
    bookAuthor.textContent = `Penulis: ${book.author}`;

    const bookYear = document.createElement('p');
    bookYear.setAttribute('data-testid', 'bookItemYear');
    bookYear.textContent = `Tahun: ${book.year}`;

    const bookActions = document.createElement('div');
    bookActions.classList.add('book-actions');

    if (book.isComplete) {
        const btnIncomplete = document.createElement('button');
        btnIncomplete.classList.add('btn-incomplete');
        btnIncomplete.setAttribute('data-testid', 'bookItemIsCompleteButton');
        btnIncomplete.textContent = 'Belum Selesai';
        btnIncomplete.addEventListener('click', function() {
            moveToIncomplete(book.id);
        });
        bookActions.appendChild(btnIncomplete);
    } else {
        const btnComplete = document.createElement('button');
        btnComplete.classList.add('btn-complete');
        btnComplete.setAttribute('data-testid', 'bookItemIsCompleteButton');
        btnComplete.textContent = 'Selesai Dibaca';
        btnComplete.addEventListener('click', function() {
            moveToComplete(book.id);
        });
        bookActions.appendChild(btnComplete);
    }

    const btnDelete = document.createElement('button');
    btnDelete.classList.add('btn-delete');
    btnDelete.setAttribute('data-testid', 'bookItemDeleteButton');
    btnDelete.textContent = 'Hapus';
    btnDelete.addEventListener('click', function() {
        deleteBook(book.id);
    });
    bookActions.appendChild(btnDelete);

    bookItem.appendChild(bookTitle);
    bookItem.appendChild(bookAuthor);
    bookItem.appendChild(bookYear);
    bookItem.appendChild(bookActions);

    return bookItem;
}

// Fungsi untuk render semua buku
function renderBooks(filteredBooks = null) {
    const incompleteBookList = document.getElementById('incompleteBookList');
    const completeBookList = document.getElementById('completeBookList');

    // Kosongkan rak
    incompleteBookList.innerHTML = '';
    completeBookList.innerHTML = '';

    const booksToRender = filteredBooks || books;

    // Filter dan tampilkan buku
    const incompleteBooks = booksToRender.filter(book => !book.isComplete);
    const completeBooks = booksToRender.filter(book => book.isComplete);

    if (incompleteBooks.length === 0) {
        const emptyMessage = document.createElement('div');
        emptyMessage.classList.add('empty-message');
        emptyMessage.textContent = 'Belum ada buku di rak ini';
        incompleteBookList.appendChild(emptyMessage);
    } else {
        incompleteBooks.forEach(book => {
            const bookElement = createBookElement(book);
            incompleteBookList.appendChild(bookElement);
        });
    }

    if (completeBooks.length === 0) {
        const emptyMessage = document.createElement('div');
        emptyMessage.classList.add('empty-message');
        emptyMessage.textContent = 'Belum ada buku di rak ini';
        completeBookList.appendChild(emptyMessage);
    } else {
        completeBooks.forEach(book => {
            const bookElement = createBookElement(book);
            completeBookList.appendChild(bookElement);
        });
    }
}

// Fungsi untuk mencari buku
function searchBook() {
    const searchInput = document.getElementById('searchBookTitle').value.toLowerCase();

    if (searchInput === '') {
        renderBooks();
        return;
    }

    const filteredBooks = books.filter(book =>
        book.title.toLowerCase().includes(searchInput)
    );

    if (filteredBooks.length === 0) {
        alert('Buku tidak ditemukan!');
        renderBooks();
    } else {
        renderBooks(filteredBooks);
    }
}