const stats = [
  {
    number: "10+",
    label: "Years of Experience",
  },
  {
    number: "500+",
    label: "Happy Clients",
  },
  {
    number: "4.9★",
    label: "Client Rating",
  },
  {
    number: "5+",
    label: "Beauty Experts",
  },
];

function Stats() {
  return (
    <section className="stats-section" id="stats">
      <div className="stats-container">
        {stats.map((stat) => (
          <div className="stat-item" key={stat.label}>
            <h3>{stat.number}</h3>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;