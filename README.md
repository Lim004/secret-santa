# 🎅 Secret Santa Web App  
A full-stack Christmas Secret Santa generator with email delivery, themes, snowfall animations, countdown timers, and a modern cozy UI.  
Built with **React + Vite (frontend)** and **Node.js + Express + Nodemailer (backend)**.

---

## ✨ Features

### 🎨 Frontend (React)
- 🎁 Create Secret Santa events  
- 👥 Add participants (name + email)  
- 🔀 Auto-generate secret pairs  
- 📬 Send individual emails with their assigned recipient  
- ⏳ Live countdown to Christmas & New Year  
- ❄ Animated snowfall effect  
- 🎄 Three fully custom themes:
  - Cozy Christmas  
  - Snowstorm  
  - New Year Gold  
- 🪟 Frosted-glass UI with premium styling  
- 🖼 Custom SVG logo  
- 🎛 Theme switcher with `localStorage` persistence  

---

### 🖥 Backend (Node.js)
- Create events  
- Manage participants  
- Random Secret Santa assignment system  
- Send emails using Gmail SMTP (App Password)  
- Secure `.env` configuration  
- JSON REST API  

---

## 🗂 Project Structure


---

## ⚙️ Installation

### 1️⃣ **Clone the repository**
```bash
git clone https://github.com/Lim004/secret-santa.git
cd secret-santa
cd backend
npm install
node server.js

cd ../frontend
npm install
