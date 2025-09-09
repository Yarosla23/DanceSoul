class TelegramController < ApplicationController
  skip_before_action :verify_authenticity_token

  def webhook
    update = JSON.parse(request.body.read)

    if update["message"]
      if update["message"]["web_app_data"]
        handle_webapp(update["message"]["web_app_data"], update["message"]["chat"]["id"])
      else
        handle_message(update["message"])
      end
    elsif update["callback_query"]
      handle_callback(update["callback_query"])
    end

    head :ok
  rescue => e
    Rails.logger.error("Telegram webhook error: #{e.class} #{e.message}\n#{e.backtrace.join("\n")}")
    head :internal_server_error
  end

  private

  def bot
    @bot ||= Telegram::Bot::Client.new(ENV["TELEGRAM_BOT_TOKEN"])
  end

  def send_message(chat_id:, text:, reply_markup: nil)
    bot.send_message(chat_id: chat_id, text: text, reply_markup: reply_markup)
  end

  def send_photo(chat_id:, photo:, caption: nil)
    bot.send_photo(chat_id: chat_id, photo: photo, caption: caption)
  end

  def send_poll(chat_id:, question:, options:, correct_option_id: 0)
    bot.send_poll(
      chat_id: chat_id,
      question: question,
      options: options,
      type: "quiz",
      correct_option_id: correct_option_id
    )
  end

  def answer_callback(callback_query_id)
    bot.answer_callback_query(callback_query_id: callback_query_id)
  end

  def handle_message(message)
    chat_id = message["chat"]["id"]
    text = message["text"]&.downcase || ""

    case text
    when "/start"
      send_message(
        chat_id: chat_id,
        text: "Привет 👋 Я твой бот! Вот что я умею:",
        reply_markup: {
          keyboard: [
            [ "📋 Меню", "ℹ️ Помощь" ],
            [ "🌐 Открыть WebApp" ]
          ],
          resize_keyboard: true
        }
      )
    when "📋 меню"
      send_message(
        chat_id: chat_id,
        text: "Выберите действие:",
        reply_markup: {
          inline_keyboard: [
            [ { text: "📷 Фото", callback_data: "send_photo" } ],
            [ { text: "❓ Викторина", callback_data: "quiz" } ],
            [ { text: "🌐 WebApp", web_app: { url: ENV["WEBAPP_URL"].to_s } } ]
          ]
        }
      )
    when "ℹ️ помощь", "/help"
      send_message(chat_id: chat_id, text: "Команды: /start, /help, меню, webapp")
    else
      send_message(chat_id: chat_id, text: "Не понял 🤔 Напиши /start")
    end
  end

  def handle_callback(query)
    chat_id = query["message"]["chat"]["id"]
    data = query["data"]

    case data
    when "send_photo"
      send_photo(chat_id: chat_id, photo: "https://placekitten.com/400/300", caption: "Вот тебе котик 🐱")
    when "quiz"
      send_poll(chat_id: chat_id, question: "Любишь ли ты Rails?", options: [ "Да ❤️", "Нет 😢" ], correct_option_id: 0)
    end

    answer_callback(query["id"])
  end

  def handle_webapp(web_app_data, chat_id)
    data = JSON.parse(web_app_data["data"]) rescue {}

    send_message(chat_id: chat_id, text: "Спасибо за данные из WebApp: #{data}")
  end
end
