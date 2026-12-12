import "./Ticker.css";

const items = [
  "Laptop Repair", "Custom PC Build", "OS Installation", "Virus Removal",
  "RAM Upgrade", "SSD Migration", "Network Setup", "Server Solutions",
  "Software Licensing", "Data Recovery", "CCTV Installation", "AMC Contracts",
];

function Track({ hidden }) {
  return (
    <ul className="ticker__track" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <li key={item} className={`ticker__item ${i % 2 ? "serif" : ""}`}>
          {item}
          <span className="ticker__sep" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

export default function Ticker() {
  return (
    <div className="ticker" role="region" aria-label="Services at a glance">
      <div className="ticker__rail">
        <Track />
        <Track hidden />
      </div>
    </div>
  );
}
