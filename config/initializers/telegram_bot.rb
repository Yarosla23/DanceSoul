require "telegram/bot"

TelegramBot = Telegram::Bot::Client.new(ENV.fetch("TELEGRAM_BOT_TOKEN"))
