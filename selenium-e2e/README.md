# Selenium E2E tests for wdvwai-seleniumOnNextJS

These are video-style Selenium WebDriver JS tests for the Next.js app at:
https://github.com/brandonbrown/wdvwai-seleniumOnNextJS

Requirements covered:
- Homepage: title text is `Home`
- Contact page: title text is `Contact Us`
- Sign up: submit email; confirmation equals `More info coming to <email>`

## 1) Run the app under test (Next.js)
```
# In a new folder (sibling to this selenium-e2e folder) clone and run the app
git clone https://github.com/brandonbrown/wdvwai-seleniumOnNextJS.git
cd wdvwai-seleniumOnNextJS
npm install
npm run dev -- -p 3344   # serve at http://localhost:3344
```

## 2) Install test deps and run the tests
```
# In another terminal
cd ../selenium-e2e
npm install --save-dev selenium-webdriver chromedriver mocha chai

# If your app runs on a non-default port, set BASE_URL accordingly, e.g.:
# macOS/Linux:
BASE_URL=http://localhost:3344 npm run test:e2e
# Windows PowerShell:
$env:BASE_URL = "http://localhost:3344"; npm run test:e2e
```

Script used:
```
npm run test:e2e
```
which maps to:
```
mocha --timeout 30000 "tests/**/*.spec.js"
```

## 3) What the tests do
- Use selenium-webdriver (Builder, By, Key, until) and explicit waits
- Check the document title on the homepage is `Home`
- Open `/contact` and verify the title/H1 is `Contact Us`
- Enter an email into `#formInput`, click `#formSubmit`, and verify `#formMessage` shows: `More info coming to <email>`

## 4) Video
Record a short screen capture showing:
1. App running (`npm run dev`)
2. Terminal where `npm run test:e2e` passes (all green)

## 5) Publish to GitHub
Initialize this folder as its own repo and push it publicly:
```
cd selenium-e2e
rm -rf .git
git init
git add .
git commit -m "Add Selenium WebDriver JS tests for wdvwai-seleniumOnNextJS"
git branch -M main
# Create a new repo on GitHub named selenium-e2e (or similar) and then:
git remote add origin <your-new-repo-url>
git push -u origin main
```
