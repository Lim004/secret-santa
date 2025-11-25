require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
app.use(cors());
app.use(express.json());

// Temporary in-memory database
let events = {}; // { eventId: { name, participants: [], assignments: [] } }

// Email transport config
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Shuffle + assignment logic
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function assignSecretSanta(participants) {
  if (participants.length < 2) {
    throw new Error("Χρειάζονται τουλάχιστον 2 άτομα!");
  }

  let santas = [...participants];
  let receivers;
  let attempts = 0;

  while (true) {
    attempts++;
    receivers = shuffle(participants);
    let valid = true;

    for (let i = 0; i < santas.length; i++) {
      if (santas[i].email === receivers[i].email) {
        valid = false;
        break;
      }
    }

    if (valid) break;
    if (attempts > 50) throw new Error("Assignment failed — try again.");
  }

  return santas.map((s, i) => ({
    santa: s,
    recipient: receivers[i],
  }));
}

// ROUTES
// Create Event
app.post('/api/events', (req, res) => {
  const id = Date.now().toString();
  const name = req.body.name || "Event";

  events[id] = {
    name,
    participants: [],
    assignments: []
  };

  res.json({ id, name });
});

// Add Participant
app.post('/api/events/:id/participants', (req, res) => {
  const event = events[req.params.id];
  if (!event) return res.status(404).json({ error: "Event not found" });

  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required" });
  }

  event.participants.push({ name, email });
  res.json(event.participants);
});

// Generate Assignments
app.post('/api/events/:id/assign', (req, res) => {
  const event = events[req.params.id];
  if (!event) return res.status(404).json({ error: "Event not found" });

  try {
    const assignments = assignSecretSanta(event.participants);
    event.assignments = assignments;
    res.json(assignments);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Send Emails
app.post('/api/events/:id/send-emails', async (req, res) => {
  const event = events[req.params.id];
  if (!event) return res.status(404).json({ error: "Event not found" });

  if (!event.assignments || event.assignments.length === 0) {
    return res.status(400).json({ error: "Generate assignments first" });
  }

  try {
    for (const pair of event.assignments) {
      await transporter.sendMail({
        from: process.env.FROM_EMAIL,
        to: pair.santa.email,
        subject: `Secret Santa 🎅 (${event.name})`,
        text: `Γεια σου ${pair.santa.name}!\n\nΟ παραλήπτης σου είναι: ${pair.recipient.name}.\nΚαλά δώρα! 🎁`
      });

      console.log(`Sent email to ${pair.santa.email}`);
    }

    res.json({ success: true, message: "Emails sent!" });
  } catch (err) {
    console.error("Email error:", err.message);
    res.status(500).json({ error: "Failed to send emails" });
  }
});

// START SERVER
app.listen(process.env.PORT, () => {
  console.log("Backend running on port", process.env.PORT);
});
