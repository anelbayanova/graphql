# Graphql
[Задание](https://github.com/01-edu/public/blob/master/subjects/graphql/README.md)

[Аудит Файл](https://github.com/01-edu/public/blob/master/subjects/graphql/audit/README.md)

### Запуск проекта локально
```bash
npm i
npm run dev
```

### Ссылка на деплой
https://graphql-theta-two.vercel.app/

### Помощник по [Аудиту Файлу](https://github.com/01-edu/public/blob/master/subjects/graphql/audit/README.md) -> проходимся по пунктам и смотрим в каком файле реализовано

**1. Невалидные креды → ошибка**
- ✅ `auth.js` бросает `throw new Error('Invalid credentials')`
- ✅ `login.js` ловит и показывает `errorMsg`

**2. Логин с валидными кредами**
- ✅ JWT сохраняется в `localStorage`
- ✅ Редирект на профиль через `router.js`

**3. Три секции профиля**
- ✅ `#section-user` → `userInfo.js`
- ✅ `#section-xp` → `xpInfo.js`
- ✅ `#section-audits` → `audits.js`

**4. Точность данных (проверяется через GraphiQL)**
- ✅ Данные приходят напрямую с API без трансформаций  → `graphql.js`
- ⚠️ Проверьте руками: залогиньтесь на [платформе](https://01.tomorrow-school.ai/) и сравни суммарный XP и audit ratio с тем что показывает профиль

**5. Четвёртая секция — графики**
- ✅ `#section-charts` → `charts.js`

**6. Два SVG-графика**
- ✅ `lineChart.js` — XP over time, чистый SVG `<polyline>`
- ✅ `pieChart.js` — Pass/Fail donut, чистый SVG `<path>`

**7. Точность данных в графиках**
- ⚠️ Проверьте: суммарное количество pass/fail в pie chart должно совпадать с количеством записей в `result` таблице где `isLast: true`
  Делал фильтрацию от экзаменов

**8. Хостинг**
- Ссылка в README.md

**9. Logout**
- ✅ `logout()` чистит `localStorage`
- ✅ Редирект на страницу логина