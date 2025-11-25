import { useState, useEffect } from 'react';
import Countdown from "./Countdown";

function App() {
  const [eventId, setEventId] = useState(null);
  const [eventName, setEventName] = useState('');

  const [participants, setParticipants] = useState([]);
  const [pName, setPName] = useState('');
  const [pEmail, setPEmail] = useState('');

  const [assignments, setAssignments] = useState([]);
  const [showAssignments, setShowAssignments] = useState(false);

  // 🌙 THEME SWITCHER
  const themes = ["theme-cozy", "theme-snow", "theme-newyear"];

  const toggleTheme = () => {
    let current = localStorage.getItem("theme") || "theme-cozy";
    let index = themes.indexOf(current);
    let next = themes[(index + 1) % themes.length];

    document.body.classList.remove(...themes);
    document.body.classList.add(next);
    localStorage.setItem("theme", next);
  };

  useEffect(() => {
    let saved = localStorage.getItem("theme") || "theme-cozy";
    document.body.classList.add(saved);
  }, []);

  // Create Event
  const createEvent = async () => {
    const res = await fetch('/api/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: eventName }),
    });

    const data = await res.json();
    setEventId(data.id);
  };

  // Add participant
  const addParticipant = async () => {
    if (!eventId) return alert("Create event first!");

    const res = await fetch(`/api/events/${eventId}/participants`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: pName, email: pEmail }),
    });

    const data = await res.json();
    setParticipants(data);
    setPName('');
    setPEmail('');
  };

  // Generate Secret Santa assignments
  const generateAssignments = async () => {
    const res = await fetch(`/api/events/${eventId}/assign`, {
      method: 'POST'
    });

    const data = await res.json();
    setAssignments(data);
    setShowAssignments(false);
  };

  // Send emails
  const sendEmails = async () => {
    const res = await fetch(`/api/events/${eventId}/send-emails`, {
      method: 'POST'
    });

    if (res.ok) {
      alert("Emails sent!");
    } else {
      alert("Error sending emails");
    }
  };

  return (
    <div className="container">

      {/* Logo */}
      <img 
        src="/vite.svg" 
        alt="Secret Santa Logo" 
        style={{
          width: "90px",
          display: "block",
          margin: "0 auto 15px",
          filter: "drop-shadow(0 0 8px rgba(255,255,255,0.6))"
        }}
      />

      {/* Countdown */}
      <Countdown />

      {/* Theme Switcher */}
      <div style={{textAlign: "center", marginBottom: "20px"}}>
        <button className="secondary" onClick={toggleTheme}>
          Change Theme
        </button>
      </div>

      <h1>🎄 Secret Santa 🎅</h1>

      {/* Create Event */}
      <h2>1. Create Event</h2>
      <input
        placeholder="event name"
        value={eventName}
        onChange={e => setEventName(e.target.value)}
        style={{ width: "60%" }}
      />
      <button onClick={createEvent} style={{ marginLeft: 10 }}>Create</button>

      {eventId && <p><b>Event ID:</b> {eventId}</p>}

      {/* Add Participants */}
      <h2>2. Add Participants</h2>
      <input
        placeholder="Name"
        value={pName}
        onChange={e => setPName(e.target.value)}
        style={{ width: "40%", marginRight: 5 }}
      />
      <input
        placeholder="Email"
        value={pEmail}
        onChange={e => setPEmail(e.target.value)}
        style={{ width: "40%" }}
      />
      <button onClick={addParticipant} style={{ marginLeft: 10 }}>Add</button>

      <ul>
        {participants.map((p, i) => (
          <li key={i}>
            {p.name} – {p.email}
          </li>
        ))}
      </ul>

      {/* Assign */}
      <h2>3. Assign</h2>
      <button onClick={generateAssignments}>Generate</button>

      {assignments.length > 0 && (
        <>
          <button 
            className="secondary"
            onClick={() => setShowAssignments(!showAssignments)}
            style={{ marginLeft: 10 }}
          >
            {showAssignments ? "Hide pairs" : "View pairs"}
          </button>

          {showAssignments && (
            <div>
              <h3>Assignments:</h3>
              <ul>
                {assignments.map((a, i) => (
                  <li key={i}>
                    {a.santa.name} → {a.recipient.name}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}

      {/* Send Emails */}
      <h2>4. Send Emails</h2>
      <button onClick={sendEmails}>Send</button>
    </div>
  );
}

export default App;
