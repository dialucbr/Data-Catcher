# Lightweight Form Data Capture Engine

A robust, minimal Node.js backend service designed to intercept, parse, and securely log incoming webhook payloads and web form submissions into a structured JSON database.

## 🛠️ Business Use Cases
* **Cost Savings:** Replaces premium middleware services (like Zapier or Make) by processing data using a lightweight custom server.
* **Lead Capturing:** Perfect for static landing pages (Webflow, Framer, HTML/CSS) that need a reliable backend endpoint to store user submissions safely.

## 🧰 Tech Stack & Architecture
* **Runtime:** Node.js
* **Framework:** Express.js (REST API Routing)
* **Storage:** Local JSON File-System Persistence (`fs` module)
* **Security:** Configured with environment isolation guardrails (`.gitignore`)

## 🗺️ System Architecture

[ Client Form Submission ] 
          │
          │ (POST Request / JSON Payload)
          ▼
   [ http://localhost:3000/submit-form ]
          │
          ├───► [ Express JSON Middleware ] ──► (Parses Data)
          │
          ▼
   [ index.js Route Handler ]
          │
          ├───► [ fs.readFile ] ──► (Checks existing data)
          │
          ▼
   [ submissions.json ] ◄────── (Appends and saves new payload)

## 🚀 How to Run & Test
1. Clone this repository to your machine.
2. Run `npm install` to download dependencies.
3. Start the application engine using:
   ```bash
   npm start
