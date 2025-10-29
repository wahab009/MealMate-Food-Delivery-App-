// src/pages/Home.jsx - Example page
// Demonstrates fetching from backend /api/test

import React, { useEffect, useState } from 'react';

export default function Home() {
  const [data, setData] = useState(null);

  useEffect(() => {
    // Example fetch to backend API. In development the Vite dev server is configured
    // to proxy requests from /api -> http://localhost:5000, so we can use a relative path.
    // Make sure the backend is running on port 5000 when testing locally.
    fetch('/api/test')
      .then((res) => res.json())
      .then(setData)
      .catch((err) => {
        console.warn('Could not reach backend:', err.message);
      });
  }, []);

  return (
    <div>
      <h1>Welcome to MealMate</h1>
      <p>This is a starter MERN scaffold (frontend using Vite + React).</p>

      <section style={{ marginTop: '1rem' }}>
        <h2>Backend test response</h2>
        <pre>{data ? JSON.stringify(data, null, 2) : 'No response yet. Start the backend to see result.'}</pre>
      </section>
    </div>
  );
}
