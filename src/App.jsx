import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Hero from './pages/Hero';

export default function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Hero />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
