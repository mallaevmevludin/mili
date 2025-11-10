# 🚀 Деплой сайта на Vercel - Пошаговая инструкция

## Способ 1: Через веб-интерфейс (Самый простой) ⭐

### Шаг 1: Регистрация на Vercel
1. Откройте браузер и перейдите на https://vercel.com
2. Нажмите **"Sign Up"** (Зарегистрироваться)
3. Выберите **"Continue with GitHub"** или **"Continue with Email"**
4. Если выбрали GitHub:
   - Войдите в свой GitHub аккаунт
   - Разрешите доступ Vercel к GitHub

### Шаг 2: Загрузка проекта на GitHub (если еще не загружен)

**Вариант A: Через GitHub Desktop (проще)**
1. Скачайте GitHub Desktop: https://desktop.github.com
2. Откройте GitHub Desktop
3. File → Add Local Repository
4. Выберите папку: `/home/mevludin/Desktop/Проекты/mili`
5. Нажмите "Create Repository"
6. Нажмите "Publish Repository"
7. Снимите галочку "Keep this code private" (или оставьте приватным)
8. Нажмите "Publish Repository"

**Вариант B: Через терминал**
```bash
cd /home/mevludin/Desktop/Проекты/mili
git init
git add .
git commit -m "Initial commit - Beauty salon website"
gh repo create mili --public --source=. --remote=origin --push
```
(Нужно установить GitHub CLI: https://cli.github.com/)

### Шаг 3: Деплой на Vercel

1. Вернитесь на https://vercel.com
2. Нажмите **"Add New..."** → **"Project"**
3. Нажмите **"Import Git Repository"**
4. Найдите репозиторий **"mili"** в списке
5. Нажмите **"Import"**

### Шаг 4: Настройки проекта

На странице настройки:

1. **Project Name:** `mili` (или любое имя)
2. **Framework Preset:** Vite (должно определиться автоматически)
3. **Root Directory:** `./` (оставьте как есть)
4. **Build Command:** `npm run build` (автоматически)
5. **Output Directory:** `dist` (автоматически)
6. **Install Command:** `npm install` (автоматически)

7. Нажмите **"Deploy"** (большая синяя кнопка)

### Шаг 5: Ожидание деплоя

- Vercel начнет сборку проекта
- Это займет 1-3 минуты
- Вы увидите логи процесса
- ✅ Когда появится "Congratulations!" - сайт готов!

### Шаг 6: Получение ссылки

После успешного деплоя:
1. Вы увидите URL вашего сайта: `https://mili-xxxxxxx.vercel.app`
2. Нажмите на URL - откроется ваш сайт!
3. Можете скопировать ссылку и делиться ей

---

## Способ 2: Через Vercel CLI (для продвинутых)

### Установка Vercel CLI:
```bash
npm install -g vercel
```

### Деплой:
```bash
cd /home/mevludin/Desktop/Проекты/mili
vercel
```

### Следуйте инструкциям:
1. `? Set up and deploy...?` → **Y** (да)
2. `? Which scope...?` → Выберите ваш аккаунт
3. `? Link to existing project?` → **N** (нет)
4. `? What's your project's name?` → **mili**
5. `? In which directory...?` → **./** (нажмите Enter)
6. `? Want to override settings?` → **N** (нет)

Vercel начнет деплой автоматически!

### Продакшн деплой:
```bash
vercel --prod
```

---

## Способ 3: Drag & Drop (Самый быстрый, но без Git)

1. Соберите проект локально:
```bash
cd /home/mevludin/Desktop/Проекты/mili
npm run build
```

2. Перейдите на https://vercel.com/new
3. Нажмите на зону **"Browse"** или перетащите папку `dist`
4. Выберите папку `/home/mevludin/Desktop/Проекты/mili/dist`
5. Нажмите "Deploy"

⚠️ **Минус:** При каждом обновлении нужно заново собирать и загружать

---

## 🎯 Рекомендация

**Используйте Способ 1** (через GitHub):
- ✅ Автоматические обновления при push
- ✅ История версий
- ✅ Откат к предыдущим версиям
- ✅ Preview для каждого commit

---

## 📝 После деплоя

### 1. Настройка домена (опционально)
1. В Vercel → Settings → Domains
2. Добавьте свой домен (например, milana-beauty.ru)
3. Настройте DNS записи по инструкции

### 2. Настройка переменных окружения
1. Settings → Environment Variables
2. Добавьте нужные переменные (если будут)

### 3. Проверьте сайт
- Откройте ваш URL
- Проверьте все страницы
- Протестируйте форму записи
- Проверьте на мобильном

---

## ⚡ Автоматические обновления

После первого деплоя через GitHub:

1. Вносите изменения в код локально
2. Commit и Push на GitHub:
```bash
git add .
git commit -m "Обновление дизайна"
git push
```
3. Vercel автоматически задеплоит обновления!

---

## 🔗 Полезные ссылки

- Vercel Dashboard: https://vercel.com/dashboard
- Документация: https://vercel.com/docs
- GitHub: https://github.com

---

## 🆘 Если что-то не работает

1. Проверьте package.json - все зависимости есть? ✅
2. Проверьте vercel.json - создан? ✅
3. Убедитесь что `npm run build` работает локально
4. Посмотрите логи ошибок в Vercel

---

## ✅ Ваш проект готов к деплою!

**Следующий шаг:** Выберите способ и начните деплой! 

**Самый простой:** Способ 1 через GitHub + Vercel веб-интерфейс

Удачи! 🚀

