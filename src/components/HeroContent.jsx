import './HeroContent.css';

export default function HeroContent() {
  return (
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
  );
}