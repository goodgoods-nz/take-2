import { useState } from 'react';

export default function H1Calculator() {
  const [zone, setZone] = useState(1);
  const [wallR, setWallR] = useState(2.6);
  const [ceilingR, setCeilingR] = useState(3.6);
  const [floorR, setFloorR] = useState(1.8);

  const H1_MIN = {
    1: { wall: 2.0, ceiling: 6.6, floor: 2.5 },
    2: { wall: 2.0, ceiling: 6.6, floor: 2.5 },
    3: { wall: 2.0, ceiling: 6.6, floor: 2.5 },
    4: { wall: 2.0, ceiling: 6.6, floor: 2.8 },
    5: { wall: 2.0, ceiling: 6.6, floor: 2.8 },
    6: { wall: 2.0, ceiling: 6.6, floor: 3.0 },
  };

  const min = H1_MIN[zone];
  const pass = wallR >= min.wall && ceilingR >= min.ceiling && floorR >= min.floor;

  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <label>Climate Zone
        <select value={zone} onChange={(e) => setZone(Number(e.target.value))}>
          {[1,2,3,4,5,6].map((z) => <option key={z} value={z}>Zone {z}</option>)}
        </select>
      </label>
      <label>Wall R-value <input type="number" step="0.1" value={wallR} onChange={(e)=>setWallR(Number(e.target.value))} /></label>
      <label>Ceiling R-value <input type="number" step="0.1" value={ceilingR} onChange={(e)=>setCeilingR(Number(e.target.value))} /></label>
      <label>Floor R-value <input type="number" step="0.1" value={floorR} onChange={(e)=>setFloorR(Number(e.target.value))} /></label>
      <div style={{ padding: '1rem', background: pass ? '#E8E54E' : '#95B5C0', color: '#203A1F', borderRadius: 8, fontWeight: 600 }}>
        {pass ? '\u2713 Meets H1 schedule minimums' : `\u2717 Below H1 minimums for Zone ${zone}`}
        <div style={{ fontWeight: 400, marginTop: '.5rem', fontSize: '.875rem' }}>
          Minimums: wall R{min.wall} \u00b7 ceiling R{min.ceiling} \u00b7 floor R{min.floor}
        </div>
      </div>
      <p style={{ fontSize: '.85rem', color: '#4A5348' }}>
        Placeholder. Paste in the full multi-step calc + PDF export from your existing React app.
      </p>
    </div>
  );
}
