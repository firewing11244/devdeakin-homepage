import React from 'react';
import './header.css';

function Header() {
  return (
    <header className="header">
      <div className="logo">DEV@Deakin</div>
      <input className="search" type="text" placeholder="Search..." />
      <div className="actions">
        <button>Post</button>
        <button>Login</button>
      </div>
    </header>
  );
}

export default Header;
