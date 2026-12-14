# Стоматологія лікаря Сіроша — демо-сайт

Статичний сайт (HTML, CSS, JS) без збірки. `index.html` — вибір із трьох дизайнів, самі дизайни в `design-1/`, `design-2/`, `design-3/`.

## Де що міняти

| Що | Файл |
|----|------|
| Телефон, адреса, графік, Instagram, лікарі, фото | `content/site.js` |
| Тексти сторінок і пункти меню | `content/texts.js` |
| Фото | `assets/photos/` |
| Стилі | `assets/css/base.css` + `design-N.css` |
| Шрифти (лежать у проєкті, ліцензія OFL) | `assets/fonts/`, `assets/css/font-*.css` |
| Title і description сторінки | у `<head>` відповідного `.html` |

У `description` частини сторінок є адреса: якщо вона зміниться, виправте і там.

## Переглянути локально

```bash
python3 -m http.server 8000
```

Відкрийте http://localhost:8000. Форми локально не надсилаються (покажуть повідомлення про помилку): вони працюють лише на Netlify.

## Залити на GitHub

1. Створіть на https://github.com/new порожній репозиторій (без README), наприклад `sirosh-dentistry`.
2. У папці проєкту виконайте, замінивши `ВАШ_ЛОГІН`:

```bash
git add .
git commit -m "Демо-сайт стоматології"
git branch -M main
git remote add origin https://github.com/ВАШ_ЛОГІН/sirosh-dentistry.git
git push -u origin main
```

## Підключити Netlify

1. На https://app.netlify.com натисніть **Add new project → Import an existing project → GitHub** і виберіть репозиторій.
2. Build command залиште порожнім, Publish directory — `.` (це вже прописано в `netlify.toml`). Натисніть **Deploy**.
3. **Увімкніть Form detection:** у проєкті відкрийте **Forms → Enable form detection**.
4. Зробіть повторний деплой: **Deploys → Trigger deploy → Deploy project**. Без цього форми, залиті до ввімкнення, не з’являться.
5. Заявки видно в розділі **Forms**: `zapys-design-1…3` (запис) і `komentar-design-1…3` (коментарі). Коментарі на сайт автоматично не потрапляють.

Далі кожен `git push` оновлює сайт автоматично.

## Важливо

Це демо: на сторінках є позначка «Демо-версія» та `noindex`, а заявки з форм бачить лише власник Netlify-проєкту — у клініку вони не надходять. Перед справжнім запуском треба прибрати позначки й `noindex` (і в `netlify.toml`), налаштувати сповіщення про заявки та додати політику конфіденційності.
