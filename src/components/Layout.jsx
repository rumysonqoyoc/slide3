import React, { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import './Layout.css'; // Aquí colocarás tus estilos

export const Layout = () => {
    const [isOpen, setIsOpen] = useState(false);
  // Alternar el estado del sidebar
    const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <div className="app-container">
      {/* Barra de menú horizontal superior */}
      <nav className="navbar">
        <button className="menu-btn" onClick={toggleSidebar}>
          ☰ Menú
        </button>
        <div className="navbar-logo">Mi Aplicación</div>
        <div className="navbar-items">
          <NavLink to="/">Inicio</NavLink>
        </div>
      </nav>

      {/* Contenedor principal */}
      <div className="main-content-wrapper">
        {/* Sidebar desplegable */}
        <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
          <ul className="sidebar-nav">
            <li>
              <NavLink to="/" >Inicio</NavLink>
            </li>
            <li>
              <NavLink to="/perfil" >Perfil</NavLink>
            </li>
            <li>
              <NavLink to="/ajustes" >Ajustes</NavLink>
            </li>
          </ul>
        </aside>

        {/* Contenido dinámico (donde se renderizan las páginas) */}
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
