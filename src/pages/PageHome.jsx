import HeroCard from '../components/HeroCard';
import HeroContent from '../components/HeroContent';
import BottomCard from '../components/BottomCard';
import './PageHome.css';

export default function PageHome() {
  return (
    <>
      <div className="hero">
        <HeroCard />
        <HeroContent />
      </div>

      <div className="bottom-cards">
        <BottomCard id="01" title="Идея" />
        <BottomCard id="02" title="Подход" />
        <BottomCard id="03" title="Результат" />
      </div>

      <div className="variant">ВАРИАНТ 17 / 30</div>
    </>
  );
}