import React from 'react';
import { glideTo } from '../utils/scroll';

export default function Footer() {
  return (
    <footer className="wrap foot">
      <p>&copy; {new Date().getFullYear()} David Kurniawan</p>
      <button type="button" className="link" onClick={() => glideTo(0)}>Back to top</button>
    </footer>
  );
}
