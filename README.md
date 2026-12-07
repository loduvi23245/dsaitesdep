# DEVSPACE

Адаптивный сайт независимого разработчика на React, TypeScript и Vite.

## Запуск

```bash
npm install
npm run dev
```

Production-сборка: `npm run build`; локальный просмотр сборки: `npm run preview`.

## Конфигурация

Скопируйте `.env.example` в `.env` и измените значения:

- `VITE_CONTACT_EMAIL` — контактный адрес. Форма готовит письмо в почтовом приложении пользователя, backend отправки не настроен.
- `VITE_DONATEPAY_URL` — DonatePay. По умолчанию указана предоставленная ссылка `https://donatepay.ru/don/1546942`.

Реквизиты оператора и тексты демонстрационных проектов редактируются в `src/config.ts` и `src/App.tsx`. Перед публикацией заполните реквизиты в конфигурации, проверьте документы и реальную практику обработки данных. Тексты документов — редактируемые шаблоны, не юридическое заключение.

## Публикация на Vercel

1. Поместите проект в GitHub, GitLab или Bitbucket.
2. В Vercel выберите **Add New → Project** и импортируйте репозиторий.
3. Vercel использует настройки из `vercel.json`: `npm ci`, `npm run build`, каталог `dist` и rewrite для React Router.
4. В **Project Settings → Environment Variables** задайте `VITE_CONTACT_EMAIL` реальным адресом. `VITE_DONATEPAY_URL` уже имеет указанную ссылку, но её можно заменить.
5. Разверните production build. После изменения environment variables потребуется новый deployment.

Не добавляйте `.env` в Git. Файл уже исключён в `.gitignore`.

Официальные SVG логотипы способов поддержки лежат в `public/`; логотип DonatePay взят с [официальной страницы бренда](https://widget.donatepay.ru/page/brand), CloudPayments — с `cdn.t-static.ru`.

## Маршруты

Основные: `/`, `/about`, `/projects`, `/projects/:slug`, `/contact`, `/support`.

Разделы «Скоро»: `/blog`, `/updates`, `/roadmap`, `/faq`.

Документы: `/privacy`, `/terms`, `/cookies`.
