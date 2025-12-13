# Telegram scenario bot

## Installaion
1. Install deps
    ```shell
    npm i
    ```

2. env
    ```shell
    cp .env.exxample .env
    ```
    Fill BOT_TOKEN & OPENAI_API_KEY (openrouter key) or comment ai extractor in createApp()

3. Start app
    * Prod
        ```shell
        npm run start
        npm run build
        ```
    * Dev
        ```shell
        npm run dev
        ```

## Архитектура
### Логика работы приложения
```Extract → Save data in DB → NextStep → Reply```

### Компоненты
1. app → бизнес-процесс
2. FlowEngine → навигация по графу
3. ExtractDataProcessor → выделение данных
4. SessionRepo → хранилище
5. TelegramAdapter → UI-слой
