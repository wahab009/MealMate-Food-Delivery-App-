// src/App.jsx - Application layout
// This component can hold shared UI (header, footer) and an <Outlet> for pages.

import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import Header from './components/Header';

export default function App() {
  return (
    <div>
      <Header />
      <main style={{ padding: '1rem' }}>
        {/* Outlet renders the matched child route (e.g., Home) */}
        <Outlet />
      </main>
      <footer style={{ padding: '1rem', textAlign: 'center' }}>
        MealMate © {new Date().getFullYear()}
      </footer>
    </div>
  );
}
