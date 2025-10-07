# 🎟️ Google Wallet Event Pass Integration

A lightweight Node.js implementation for creating and distributing **Google Wallet Event Passes**.

This app handles:
- Creating an **Event Ticket Class**
- Generating **Event Ticket Objects** per user
- Issuing **Save to Google Wallet** links (JWT-based)

---

## ⚙️ Setup

### 1. Clone the project
```bash
git clone https://github.com/BunyodL/google-wallet.git
cd google-wallet
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment
Create a `.env` file in the root directory from `.env.example`.
Add your Google service account key as credentials.json (with Wallet API access enabled).

---

## 🚀 Run the App
```bash
npm run start
```

## 🧩 How It Works

1. createEventPassClass() — registers your event ticket class.
2. createEventPassObject(email) — builds a ticket object for the user.
3. buildEventPassSaveUrl(email) — generates a JWT-based Save-to-Wallet link.
4. Express route (POST /) — connects all steps and returns the Wallet button.