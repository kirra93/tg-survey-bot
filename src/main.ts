import { createTelegramAdapter } from "./infra/adapters/telegram"

async function main() {
  // const app = createApp()
  const tg = createTelegramAdapter()
  await tg.start()

  //
}

main()
