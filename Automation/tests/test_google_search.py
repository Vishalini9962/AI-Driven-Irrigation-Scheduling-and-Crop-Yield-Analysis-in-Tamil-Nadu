from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service

def test_google():
    service = Service("C:/chromedriver-win64/chromedriver.exe")  # Update path if needed
    driver = webdriver.Chrome(service=service)

    driver.get("https://www.google.com")

    search_box = driver.find_element(By.NAME, "q")
    search_box.send_keys("OpenAI ChatGPT")
    search_box.submit()

    print("Page Title:", driver.title)
    driver.quit()

if __name__ == "__main__":
    test_google()
