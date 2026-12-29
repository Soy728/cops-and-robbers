import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

function App() {
  return (
    <main className="grid min-h-dvh place-content-center bg-amber-50 text-center">
      <p className="mb-3 font-bold tracking-widest text-amber-800">
        여름방학 · 오후 5시 30분
      </p>
      <h1 className="text-5xl font-black tracking-tight text-blue-900">
        경찰과 <span className="text-red-700">도둑</span>
      </h1>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
