export default function CityChips({ counts, selected, onSelect }) {
  const cities = Object.keys(counts).sort((a, b) => counts[b] - counts[a] || a.localeCompare(b));
  const isSelected = (c) => selected.toLowerCase() === c.toLowerCase();

  return (
    <div className="chips" role="group" aria-label="City">
      <button className="chip" type="button" aria-pressed={!selected} onClick={() => onSelect("")}>
        All cities
      </button>
      {cities.map((c) => (
        <button key={c} className="chip" type="button" aria-pressed={isSelected(c)} onClick={() => onSelect(c)}>
          {c}
          <small>{counts[c]}</small>
        </button>
      ))}
    </div>
  );
}
