import './App.css';

function App() {
  return (
    <div className="page">
      {/* Шапка */}
      <header className="navbar">
        <div className="logo">BOTANICA</div>
        <nav className="nav-links">
          <a href="#">Главная</a>
          <a href="#">Сад</a>
          <a href="#">Растения</a>
          <a href="#">Советы</a>
          <a href="#">Галерея</a>
          <a href="#">Магазин</a>
        </nav>
        <button className="btn-dark">Подробнее</button>
      </header>

      {/* Основной блок */}
      <main className="main">
        <div className="hero">
          {/* Левая карточка */}
          <div className="hero-card">
            <span className="hero-number">01</span>
            <span className="hero-label">СОЗДАВАЙТЕ</span>
          </div>

          {/* Правая часть */}
          <div className="hero-content">
            <p className="eyebrow">ИДЕИ И ВОЗМОЖНОСТИ</p>
            <h1 className="hero-title">
              Технологии для<br />смелых решений
            </h1>
            <p className="hero-text">
              Продуманный подход, ясная навигация и решения, которые
              помогают двигаться вперёд.
            </p>

            <div className="hero-actions">
              <button className="btn-light">Подробнее</button>
              <div className="dots">
                <div className="dot-box">
                  <div className="dot dot-light"></div>
                </div>
                <div className="dot-box">
                  <div className="dot dot-dark"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Нижние карточки */}
        <div className="bottom-cards">
          {[
            { id: '01', title: 'Идея' },
            { id: '02', title: 'Подход' },
            { id: '03', title: 'Результат' },
          ].map((item) => (
            <div className="bottom-card" key={item.id}>
              <span className="bottom-id">{item.id}</span>
              <span className="bottom-title">{item.title}</span>
            </div>
          ))}
        </div>

        <div className="variant">ВАРИАНТ 17 / 30</div>
      </main>
    </div>
  );
}

export default App;