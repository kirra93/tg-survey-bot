import { Bot } from "grammy"
import { HandleMessage } from "../app/handleMessage"

export function createTelegramAdapter(tgBotToken: string, handleMessage: HandleMessage) {
  const bot = new Bot(tgBotToken)

  bot.command("start", async (ctx) => {
    if (!ctx.from) {
      return
    }

    try {
      await handleMessage.resetSession(String(ctx.from.id))
      await ctx.reply("Добро пожаловать. Запущен и работает!")
    } catch (error) {
      console.error("Error resetting session:", error)
      await ctx.reply("Произошла ошибка при запуске бота.")
    }
  })

  bot.on("message", async (ctx) => {
    if (!ctx.from || !ctx.message.text) {
      return
    }

    try {
      const reply = await handleMessage.execute({
        userId: String(ctx.from.id),
        text: ctx.message.text,
      })

      if (reply) {
        await ctx.reply(reply)
      }
    } catch (error) {
      console.error("Error handling message:", error)
      await ctx.reply("Произошла ошибка при обработке сообщения.")
    }
  })

  return {
    /**
     * @todo https://grammy.dev/ru/guide/deployment-types
     */
    start: async () => {
      await bot.start()
      console.log("Telegram adapter started")
    },
  }
}
