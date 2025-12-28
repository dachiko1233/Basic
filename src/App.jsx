import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Hero from './pages/Hero';
import Sign from './pages/Sign';

export default function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/signin" element={<Sign />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
