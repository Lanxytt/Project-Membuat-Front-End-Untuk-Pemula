// Konstanta untuk key localStorage
const STORAGE_KEY = 'BOOKSHELF_APP';

// Fungsi untuk cek apakah localStorage tersedia
function isStorageExist() {
    if (typeof(Storage) === "undefined") {
        alert('Browser Anda tidak mendukung localStorage');
        return false;
    }
    return true;
}

// Fungsi untuk menyimpan data ke localStorage
function saveData(books) {
    if (isStorageExist()) {
        const parsed = JSON.stringify(books);
        localStorage.setItem(STORAGE_KEY, parsed);
    }
}

// Fungsi untuk mengambil data dari localStorage
function loadData() {
    if (isStorageExist()) {
        const serializedData = localStorage.getItem(STORAGE_KEY);
        if (serializedData !== null) {
            return JSON.parse(serializedData);
        }
    }
    return [];
}