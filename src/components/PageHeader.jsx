export default function PageHeader({ eyebrow, title, sub, action }) {
  return (
    <div className="top">
      <div>
        <div className="date">{eyebrow}</div>
        <h1>{title}</h1>
        <p className="sub">{sub}</p>
      </div>
      {action}
    </div>
  );
}
