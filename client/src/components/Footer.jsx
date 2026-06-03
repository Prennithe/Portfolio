import React from 'react';

export default function Footer() {
  return (
    <footer className="py-10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="border-t border-white/10 pt-6 text-center text-sm text-slate-300/80">
          <p>
            © {new Date().getFullYear()} <span className="text-slate-100">PRENNITHE S G</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

