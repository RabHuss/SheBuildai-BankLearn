# BankLearn

Offline digital banking and financial literacy simulator (PRD v2). HTML, CSS and JavaScript, built with Vite and packaged for Android with Capacitor. Colours: dark green, blue and white.

All money, accounts and transactions are fictional. The app never connects to a bank or the internet. The practice PIN is **1234**.

## What is in it
- **Dashboard**: practice bank and wallet balances, module tiles, lesson and quiz progress.
- **ATM simulation**: insert card, PIN (3 tries, then the card is kept), balance enquiry, cash withdrawal (₦500 steps, ₦40,000 limit), transfer with name check, mini statement, card return.
- **Mobile banking**: transfer (₦10 fee, account name check), airtime, bills (electricity gives a practice token), each with review, PIN and receipt.
- **Mobile wallet**: add money from the bank account, send to a phone number, receive, pay a shop by code.
- **Lessons**: 10 bilingual lessons with an example and audio controls.
- **Quiz**: 10 bilingual questions, instant feedback, score and review of wrong answers.
- **History**: every practice transaction, filter by ATM / bank / wallet, reset.
- **Settings**: English or Hausa, text size, high contrast, reduce motion, clear data.
- Validation rejects empty, zero, negative and over-balance amounts. Everything is saved in localStorage on the device.

## Files
- `index.html`: app shell
- `src/css/style.css`: styles and colours (variables at the top)
- `src/js/app.js`: screens and simulation logic
- `src/data/content.js`: all English and Hausa text, lessons and quiz
- `public/audio/en`, `public/audio/ha`: lesson recordings (see README.txt there)

## Run in a browser
```
npm install
npm run dev
```

## Build the Android app
Needs Android Studio with an Android SDK.
```
npm install
npm run build
npx cap add android      # first time only
npx cap sync android
npx cap open android     # then Run or Build > Build APK in Android Studio
```
After any change to the web code run `npm run build && npx cap sync android` again.

## Before the pilot
- Hausa text in `src/data/content.js` is a first draft: have a fluent speaker review it (PRD section 6).
- Add the lesson recordings to `public/audio`.
