# RelayChat

A full-stack real-time chat application supporting 1:1 and group messaging, built with **Node.js**, **Express**, **MongoDB**, **Socket.IO**, and **React**.

RelayChat uses a unified `Conversation` model for both direct and group chats, room-based Socket.IO message routing, and accurate multi-recipient delivery and read-receipt tracking.

---

## Features

- **1:1 & Group Messaging** — Unified conversation model (`direct` and `group`) sharing one message-routing path
- **Real-Time Delivery** — Room-based Socket.IO broadcasting (`socket.to(roomId)`) with automatic catch-up for offline users on reconnect
- **Accurate Delivery & Read Receipts** — Tracks `deliveredTo` and `seenBy` per message; in groups, a message is only marked **seen** once **every** other member has viewed it
- **Typing Indicators** — Scoped per conversation, supporting multiple simultaneous typers in groups
- **Contact System** — Search users, send/accept/reject contact requests, and automatically create a 1:1 conversation on accept
- **Group Chats** — Create groups with accepted contacts, with live notifications for online invitees
- **Online Presence** — Real-time online/offline status tracking
- **Persistent History & Unread Counts** — Ordered message history stored in MongoDB with per-conversation unread counts

---

## Tech Stack

- **Frontend:** React, Vite, React Router, Zustand, Socket.IO Client
- **Backend:** Node.js, Express, MongoDB (Mongoose), Socket.IO, JWT Authentication, bcrypt

---

## Architecture Highlights

### Unified Conversation Model
Both 1:1 and group chats use a single `Conversation` schema (`type: "direct" | "group"`, `members: []`) with membership verification on the server before routing messages.

### Group-Safe Read Receipts
Instead of marking a message as seen when the first group member opens the chat, RelayChat compares `deliveredTo` and `seenBy` counts against `expectedRecipients = members.length - 1`:

```text
seenCount      >= expectedRecipients  →  "seen"
deliveredCount >= expectedRecipients  →  "delivered"
otherwise                             →  "sent"
```

---

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB (local instance or MongoDB Atlas)

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/RelayChat.git
cd RelayChat
```

### 2. Install dependencies
```bash
cd backend
npm install

cd ../frontend
npm install
```

### 3. Configure Environment Variables

Create `backend/.env`:
```env
PORT=8080
MONGO_URI=<your-mongodb-connection-string>
JWT_SECRET=<your-jwt-secret>
FRONTEND_URL=http://localhost:5173
```

Create `frontend/.env` (optional for local dev; defaults to `http://localhost:8080`):
```env
VITE_API_URL=http://localhost:8080
```

### 4. Run Locally

Start the backend:
```bash
cd backend
npm start
```

Start the frontend (in a separate terminal):
```bash
cd frontend
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Project Structure

```text
RelayChat/
├── backend/
│   ├── config/          # Database connection
│   ├── middleware/      # JWT auth middleware (REST & Socket.IO)
│   ├── models/          # Mongoose schemas (User, Message, Conversation)
│   ├── routes/          # REST API routes (auth, contacts, messages, groups)
│   ├── socket/          # Socket.IO connection & event handlers
│   └── server.js        # Express + Socket.IO entry point
└── frontend/
    └── src/
        ├── components/  # UI components (ContactList, ConversationList, RequestList, etc.)
        ├── context/     # OnlineUsers & Typing React contexts
        ├── pages/       # HomePage, ChatPage, LoginPage, SignupPage
        ├── store/       # Zustand stores (useMessageStore, useContactStore, useToastStore)
        └── socket.js    # Socket.IO client setup
```