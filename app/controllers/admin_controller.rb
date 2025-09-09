class AdminController < ApplicationController
  def index
  end

  def send_message
    chat_id = params[:chat_id]
    text = params[:text]

    if chat_id.blank? || text.blank?
      redirect_to admin_path, alert: "Нужно ввести chat_id и text"
      return
    end

    TelegramBot.api.send_message(chat_id:, text:)
    redirect_to admin_path, notice: "Сообщение отправлено!"
  rescue => e
    redirect_to admin_path, alert: "Ошибка: #{e.message}"
  end
end
