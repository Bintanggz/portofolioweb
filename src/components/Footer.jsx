import React from 'react';

export default function Footer() {
  return (
    <footer className="py-8 text-center text-textMuted border-t border-borderMain">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Hafizh Izdihar. All rights reserved.
        </p>
        <div className="flex gap-4 text-sm">
          <a href="#" className="hover:text-accentMain transition-colors">Privacy</a>
          <a href="#" className="hover:text-accentMain transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
}
