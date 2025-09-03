require "test_helper"

class TelegramWebAppControllerTest < ActionDispatch::IntegrationTest
  test "should get index" do
    get telegram_web_app_index_url
    assert_response :success
  end
end
