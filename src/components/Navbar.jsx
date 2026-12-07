import { NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="logo">BOTANICA</div>

      <nav className="nav-links">
        <NavLink to="/">Главная</NavLink>
        <NavLink to="/garden">Сад</NavLink>
        <NavLink to="/plants">Растения</NavLink>
        <NavLink to="/tips">Советы</NavLink>
        <NavLink to="/gallery">Галерея</NavLink>
        <NavLink to="/shop">Магазин</NavLink>
      </nav>

      <button className="btn-dark">Подробнее</button>
    </header>
  );
}