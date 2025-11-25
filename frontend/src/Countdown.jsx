import { useEffect, useState } from "react";

function Countdown() {
  const [timeLeft, setTimeLeft] = useState({});
  const [mode, setMode] = useState("christmas"); // "christmas" or "newyear"

  const getTargetDate = () => {
    const year = new Date().getFullYear();

    if (mode === "christmas") {
      return new Date(`December 25, ${year} 00:00:00`);
    } else {
      return new Date(`January 1, ${year + 1} 00:00:00`);
    }
  };

  const calculateTime = () => {
    const now = new Date();
    const target = getTargetDate();
    const diff = target - now;

    if (diff <= 0) {
      if (mode === "christmas") {
        setMode("newyear");
      }
      return;
    }

    setTimeLeft({
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    });
  };

  useEffect(() => {
    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, [mode]);

  return (
    <div style={{
      textAlign: "center",
      marginBottom: "20px",
      padding: "15px 20px",
      background: "rgba(255,255,255,0.15)",
      borderRadius: "12px",
      backdropFilter: "blur(4px)",
      color: "#fff",
      fontSize: "20px",
      boxShadow: "0 0 10px rgba(255,255,255,0.3)"
    }}>
      {mode === "christmas" ? (
        <h2 style={{marginTop:0}}>🎄 Countdown to Christmas 🎅</h2>
      ) : (
        <h2 style={{marginTop:0}}>✨ Countdown to New Year 🎆</h2>
      )}

      <div>
        <b>{timeLeft.days}</b> days • 
        <b> {timeLeft.hours}</b> hours • 
        <b> {timeLeft.minutes}</b> min • 
        <b> {timeLeft.seconds}</b> sec
      </div>
    </div>
  );
}

export default Countdown;
