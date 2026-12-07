import './BottomCard.css';

export default function BottomCard({ id, title }) {
  return (
    <div className="bottom-card">
      <span className="bottom-id">{id}</span>
      <span className="bottom-title">{title}</span>
    </div>
  );
}