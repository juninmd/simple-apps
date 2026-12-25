import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { squarify } from '../utils/treemap';

const MAX_TILES = 25;
const MIN_SHARE = 0.02; // a feature without pledges still gets a tile that can be read and tapped
const capOf = (feature) => feature.pledged_amount || 0;

const MarketHeatmap = ({ features = [] }) => {
  const navigate = useNavigate();
  const mapRef = useRef(null);
  const [size, setSize] = useState({ w: 1000, h: 256 });

  const activeFeatures = features
    .filter(f => f.status !== 'completed' && f.status !== 'rejected')
    .sort((a, b) => capOf(b) - capOf(a))
    .slice(0, MAX_TILES);
  const isEmpty = activeFeatures.length === 0;

  // Good tile shapes depend on the shape of the box: wide on a desktop, almost square on a phone
  useEffect(() => {
    if (isEmpty || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(([{ contentRect }]) => setSize({ w: contentRect.width, h: contentRect.height }));
    observer.observe(mapRef.current);
    return () => observer.disconnect();
  }, [isEmpty]);

  if (isEmpty) return null;

  const totalCap = activeFeatures.reduce((sum, f) => sum + capOf(f), 0) || 1;
  const tiles = squarify(activeFeatures.map(f => Math.max(capOf(f) / totalCap, MIN_SHARE)), size.w, size.h);

  // Simulate "Heat" based on votes (momentum) relative to others; computed once, not per tile
  const maxVotes = Math.max(...activeFeatures.map(f => f.votes)) || 1;
  const getColor = (feature) => {
    const intensity = feature.votes / maxVotes;

    // Green shades for positive momentum; text color keeps AA contrast on each shade
    if (intensity > 0.8) return 'bg-emerald-400 text-emerald-950'; // Hot
    if (intensity > 0.6) return 'bg-emerald-500 text-emerald-950';
    if (intensity > 0.4) return 'bg-emerald-700 text-white';
    if (intensity > 0.2) return 'bg-emerald-800 text-white';
    return 'bg-slate-700 text-white'; // Cold
  };

  return (
    <section aria-labelledby="heatmap-title" className="bg-surface p-4 sm:p-5 rounded-card shadow-card ring-1 ring-line">
      <div className="flex flex-wrap justify-between items-baseline gap-2 mb-3">
          <h2 id="heatmap-title" className="text-base font-semibold text-ink flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true"></span>
            Live Market Map
          </h2>
          <span className="text-xs text-ink-subtle">Size = Market Cap • Color = Momentum</span>
      </div>

      <div ref={mapRef} className="relative w-full h-64 rounded-xl overflow-hidden bg-night">
        {activeFeatures.map((feature, i) => {
          const { x, y, w, h } = tiles[i];
          const cap = capOf(feature);
          const label = `${feature.title}: $${cap.toLocaleString()} • ${feature.votes} Votes`;

          return (
            <button
              type="button"
              key={feature.id}
              onClick={() => navigate(`/feature/${feature.id}`)}
              style={{
                left: `calc(${(x / size.w) * 100}% + 2px)`,
                top: `calc(${(y / size.h) * 100}% + 2px)`,
                width: `calc(${(w / size.w) * 100}% - 4px)`,
                height: `calc(${(h / size.h) * 100}% - 4px)`
              }}
              className={`
                absolute flex flex-col items-center justify-center px-0.5 overflow-hidden
                hover:brightness-110 focus-visible:z-10
                rounded-md
                ${getColor(feature)}
              `}
              title={label}
              aria-label={label}
            >
              <span className={`font-semibold truncate w-full text-center leading-tight ${w < 48 || h < 30 ? 'text-[10px]' : 'text-xs'}`}>
                {feature.ticker || feature.title.substring(0, 3).toUpperCase()}
              </span>
              {cap > 0 && w >= 56 && h >= 44 && (
                <span className="opacity-80 text-xs font-mono truncate">
                    ${cap < 1000 ? cap : (cap / 1000).toFixed(1) + 'k'}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default MarketHeatmap;
