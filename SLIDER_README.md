# Слайдер DanceSoul

## Описание
Слайдер реализован с использованием библиотеки Swiper.js и Stimulus контроллера.

## Компоненты

### 1. HTML разметка
```erb
<div data-controller="slider" class="swiper w-full max-w-4xl mx-auto">
  <div class="swiper-wrapper">
    <div class="swiper-slide">
      <%= image_tag "image.jpg", class: "w-full h-auto rounded-xl shadow" %>
    </div>
    <!-- Добавьте больше слайдов по необходимости -->
  </div>

  <!-- Кнопки навигации -->
  <div class="swiper-button-next"></div>
  <div class="swiper-button-prev"></div>

  <!-- Пагинация -->
  <div class="swiper-pagination"></div>
</div>
```

### 2. JavaScript контроллер
Файл: `app/javascript/controllers/slider_controller.js`

Настройки слайдера:
- Автопрокрутка каждые 3 секунды
- Адаптивное количество слайдов (1 на мобильных, 2 на планшетах, 3 на десктопах)
- Бесконечная прокрутка (loop: true)
- Кнопки навигации и пагинация

### 3. CSS стили
Стили находятся в `app/assets/stylesheets/navigation.css` и включают:
- Кастомные стили для кнопок навигации
- Стили для пагинации
- Адаптивные стили для слайдов

## Устранение неполадок

### Слайдер не работает:
1. Убедитесь, что JavaScript и CSS файлы собраны:
   ```bash
   npm run build
   npm run build:css
   ```

2. Проверьте консоль браузера на наличие ошибок

3. Убедитесь, что изображения существуют в `app/assets/images/`

4. Проверьте, что Stimulus контроллер подключен в `app/javascript/controllers/index.js`

### Добавление новых слайдов:
1. Добавьте изображение в `app/assets/images/`
2. Добавьте новый `div` с классом `swiper-slide` в HTML
3. Пересоберите CSS: `npm run build:css`

## Зависимости
- Swiper.js 11.2.10
- Stimulus 3.2.2
- Tailwind CSS 4.1.11
