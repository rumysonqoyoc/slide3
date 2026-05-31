import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import {Layout} from './components/Layout';
import {Inicio} from './pages/Inicio';
import {Perfil} from './pages/Perfil';
import {Ajustes} from './pages/Ajustes';

export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Inicio />} />
          <Route path="perfil" element={<Perfil />} />
          <Route path="ajustes" element={<Ajustes />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
