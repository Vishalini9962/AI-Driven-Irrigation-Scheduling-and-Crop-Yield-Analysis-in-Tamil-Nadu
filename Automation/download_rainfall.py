from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
import time
import os

# Set download directory
download_dir = r"C:\Users\visha\agriculture\automation\downloaded_files"
if not os.path.exists(download_dir):
    os.makedirs(download_dir)

# Chrome options
options = Options()
options.add_experimental_option("prefs", {
    "download.default_directory": download_dir,
    "download.prompt_for_download": False,
    "download.directory_upgrade": True,
    "safebrowsing.enabled": True
})

# ChromeDriver path
chrome_driver_path = r"C:\chromedriver-win64\chromedriver.exe"
service = Service(chrome_driver_path)
driver = webdriver.Chrome(service=service, options=options)

try:
    driver.get("https://www.imd.gov.in/")
    time.sleep(5)

    # Click through navigation to reach the rainfall data download
    # Replace below with actual XPATH after inspecting the site
    rainfall_link = driver.find_element(By.XPATH, "//div[text()='Daily data of IMD rainfall during January 2022']")
    rainfall_link.click()

    time.sleep(10)  # Wait for download (adjust if needed)
    print("✅ Attempted download. Check folder:", download_dir)

except Exception as e:
    print(f"❌ Error occurred: {e}")
finally:
    driver.quit()

