"use client";

import { useState } from "react";
import axios from "axios";

export default function Event() {
  const [event, setEvent] = useState("");

 const sendEvent = async () => {
  const token = localStorage.getItem("token");

  await axios.post(
    `http://127.0.0.1:8000/events?event_name=${event}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,  // ✅ FIX
      },
    }
  );

  alert("Event sent");
};

  return (
    <div style={{ padding: 20 }}>
      <h2>Send Event</h2>

      <input onChange={(e) => setEvent(e.target.value)} />
      <br /><br />

      <button onClick={sendEvent}>Send</button>
    </div>
  );
}