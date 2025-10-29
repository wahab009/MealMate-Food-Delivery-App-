// src/components/Header.jsx - small header component

import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header style={{ padding: '1rem', background: '#f8f8f8' }}>
      <nav style={{ display: 'flex', gap: '1rem' }}>
        <Link to="/">Home</Link>
        {/* Add more links/pages here as the app grows */}
      </nav>
    </header>
  );
}
