# ad_project_2026

## Настройка проекта

### 1. PostgreSQL
Создайте базу данных `malyshok`:
```sql
CREATE DATABASE malyshok;
```

Выполните SQL скрипт для создания таблиц:
```bash
psql -U postgres -d malyshok -f server/sql/schema.sql
```

### 2. Бэкенд (Express API)
```bash
cd server
npm install
```

Настройте подключение к PostgreSQL в `server/.env`:
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=malyshok
DB_USER=postgres
DB_PASSWORD=ваш_пароль
PORT=3001
```

Запустите сервер:
```bash
npm start
```

### 3. Фронтенд (Vue)
```bash
npm install
npm run serve
```

Фронтенд будет доступен на `http://localhost:8080`
