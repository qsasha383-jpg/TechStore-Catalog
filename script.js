// Функція для кнопки
function showAlert(name) {
    alert(name + " додано до кошика!");
}

// Пошук/Фільтрація
document.getElementById('filterInput').addEventListener('keyup', function() {
    let filter = this.value.toLowerCase();
    let cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        let name = card.getAttribute('data-name').toLowerCase();
        if (name.includes(filter)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
});