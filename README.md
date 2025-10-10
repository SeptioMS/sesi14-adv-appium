

# 📱 Appium Mobile Test Project II — sesi14-adv-appium

Advanced mobile test automation project using **WebdriverIO** and **Appium** for Android applications.

This project demonstrates end-to-end mobile testing, integrating modern test automation practices, configuration management, and reporting tools.

---

## 🧩 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup & Installation](#setup--installation)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Environment Variables](#environment-variables)
- [Reporting](#reporting)
- [CI/CD Integration (GitHub Actions)](#cicd-integration-github-actions)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

---

## 🚀 Overview

This repository contains an **advanced Appium test automation setup** built with **WebdriverIO** for Android devices or emulators.

Key goals:
- Automate functional and regression tests for Android apps.
- Practice mobile testing best practices with reusable configuration.
- Integrate Allure for rich test reporting.

---

## 🧠 Tech Stack

| Tool | Purpose |
|------|----------|
| [WebdriverIO](https://webdriver.io/) | Test automation framework |
| [Appium](https://appium.io/) | Mobile automation engine |
| [Node.js](https://nodejs.org/) | Runtime for JS-based testing |
| [Allure Report](https://docs.qameta.io/allure/) | Beautiful test reporting |
| [GitHub Actions](https://github.com/features/actions) | CI/CD pipeline |

---

## 📂 Project Structure

```

sesi14-adv-appium/
│
├── test/
│   ├── specs/
│   │   └── sample.test.js       # Example test cases
│   ├── pageobjects/
│   │   └── login.page.js        # Example Page Object
│
├── wdio.conf.js                 # WebdriverIO configuration
├── package.json
├── .env                         # Environment variables (ignored in git)
└── README.md

````

---

## ⚙️ Setup & Installation

### 1. Clone the repository
```bash
git clone https://github.com/SeptioMS/sesi14-adv-appium.git
cd sesi14-adv-appium
````

### 2. Install dependencies

```bash
npm install
```

### 3. Install and start Appium

If Appium is not installed:

```bash
npm install -g appium
```

Then start it:

```bash
appium
```

### 4. Prepare Android environment

* Install **Android Studio** and set up SDKs.
* Add Android tools to your `PATH`.
* Enable developer mode and USB debugging if using a real device.

---

## 🔧 Configuration

Main configuration file: **`wdio.conf.js`**

Example snippet:

```js
capabilities: [{
  platformName: "Android",
  deviceName: process.env.DEVICE_NAME || "emulator-5554",
  automationName: "UiAutomator2",
  app: process.env.APP_PATH || "/path/to/your/app.apk",
  appPackage: "com.example.myapp",
  appActivity: "com.example.myapp.MainActivity"
}],
services: ['appium'],
reporters: ['spec', ['allure', { outputDir: 'allure-results' }]],
```

You can override these values using environment variables for flexibility across environments.

---

## ▶️ Running Tests

### Run all tests

```bash
npx wdio run wdio.conf.js
```

or using npm script:

```bash
npm test
```

### Run specific spec

```bash
npx wdio run wdio.conf.js --spec ./test/specs/login.test.js
```

---

## 🔐 Environment Variables

You can create a `.env` file in the project root to manage sensitive paths and device details.

Example `.env`:

```bash
DEVICE_NAME=emulator-5554
APP_PATH=/Users/username/Downloads/demo-app.apk
PLATFORM_VERSION=13
```

To load `.env`, install [dotenv](https://www.npmjs.com/package/dotenv) if not already configured:

```bash
npm install dotenv
```

Then import it at the top of your `wdio.conf.js`:

```js
require('dotenv').config();
```

---

## 📊 Reporting

This project uses **Allure Reports**.

Generate and view the report after tests finish:

```bash
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report
```

Allure report includes:

* Test suite breakdown
* Step-by-step logs
* Screenshots on failure
* Device & environment metadata

---

## ⚡ CI/CD Integration (GitHub Actions)

Automate tests in CI using the workflow below:

`.github/workflows/android-tests.yml`

```yaml
name: Android Appium Tests

on:
  push:
    branches: [ main ]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'

      - name: Install dependencies
        run: npm ci

      - name: Run Appium tests
        run: npx wdio run wdio.conf.js

      - name: Generate Allure Report
        run: |
          npx allure generate allure-results --clean -o allure-report
          echo "Allure Report generated successfully"
```

---

## 🩵 Troubleshooting

| Issue                        | Possible Fix                                  |
| ---------------------------- | --------------------------------------------- |
| Appium not connecting        | Check device connection with `adb devices`    |
| Timeout or app not launching | Ensure app path & package are correct         |
| WebdriverIO config errors    | Run `npx wdio config` to regenerate           |
| Allure report empty          | Ensure test results exist in `allure-results` |

---

## 🤝 Contributing

Contributions are welcome!
Please:

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/new-test`)
3. Commit changes with clear messages
4. Submit a Pull Request

---

## 🪪 License

This project is licensed under the **MIT License**.
See [LICENSE](LICENSE) for details.

---

### 💬 Author

**SeptioMS**
📎 [GitHub Profile](https://github.com/SeptioMS)
🧪 Built with love for learning advanced Appium testing 🚀
