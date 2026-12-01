let tg = window.Telegram.WebApp;
tg.expand(); // Разворачиваем на весь экран

// Настраиваем главную кнопку Telegram
tg.MainButton.textColor = "#ffffff";
tg.MainButton.color = "#2481cc";

let selectedBrand = "";

// Функция для обработки клика по карточке
function selectCar(brand, elementId) {
    let element = document.getElementById(elementId);
    
    // Убираем выделение со всех карточек
    document.querySelectorAll('.card').forEach(c => c.classList.remove('selected'));
    
    // Если нажали на ту же карточку, что и была выбрана
    if (selectedBrand === brand && tg.MainButton.isVisible) {
        tg.MainButton.hide();
        selectedBrand = "";
        return;
    }

    // Выделяем выбранную карточку
    element.classList.add('selected');
    selectedBrand = brand;
    
    // Показываем кнопку "Показать информацию"
    tg.MainButton.setText(`Показать информацию о ${brand}`);
    tg.MainButton.show();
}

// Навешиваем события на кнопки
document.getElementById("btn_bmw").addEventListener("click", () => selectCar("bmw", "btn_bmw"));
document.getElementById("btn_audi").addEventListener("click", () => selectCar("audi", "btn_audi"));
document.getElementById("btn_toyota").addEventListener("click", () => selectCar("toyota", "btn_toyota"));
document.getElementById("btn_tesla").addEventListener("click", () => selectCar("tesla", "btn_tesla"));

// Обработка нажатия на главную кнопку Telegram
Telegram.WebApp.onEvent("mainButtonClicked", function () {
    if (selectedBrand) {
        tg.sendData(selectedBrand); // Отправляем данные боту
    }
});