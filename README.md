# Telegram scenario bot

## Как должно работать
1. Принимаем сообщение
2. Разбираем сообщение
3. Сохранение данных в бд
3. Хендлер решает что делать дальше

## Архитектура
### Логика работы приложения
```Extract → Save data in DB → NextStep → Reply```

### Компоненты
1. UseCase → бизнес-процесс
2. FlowEngine → навигация по графу
3. ExtractDataProcessor → выделение данных
4. SessionRepo → хранилище
5. TelegramAdapter → UI-слой