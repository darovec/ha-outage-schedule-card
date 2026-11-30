export const styles = `
  :host { display: block; min-width: 0; }
  ha-card {
    box-sizing: border-box;
    padding: 16px;
    color: var(--primary-text-color, #212121);
    background: var(--ha-card-background, var(--card-background-color, #fff));
    border-radius: var(--ha-card-border-radius, 12px);
    overflow-wrap: anywhere;
  }
  [hidden] { display: none !important; }
  h2, h3, p, dl, dd, ul { margin: 0; }
  h2 { font-size: 1.2rem; font-weight: 600; }
  h3 { font-size: 1rem; }
  header, section { display: grid; gap: 8px; }
  section {
    margin-top: 14px;
    padding-top: 12px;
    border-top: 1px solid var(--divider-color, #d9d9d9);
  }
  .heading, dl > div { display: flex; flex-wrap: wrap; gap: 4px 12px; justify-content: space-between; }
  .muted, dt, .axis { color: var(--secondary-text-color, #666); }
  .track { display: block; width: 100%; height: 28px; border-radius: 6px; overflow: hidden; }
  .segment { cursor: pointer; }
  .segment.on { fill: var(--success-color, #388e3c); }
  .segment.off { fill: var(--error-color, #d32f2f); }
  .segment.unknown { fill: var(--disabled-text-color, #858585); }
  .segment:focus-visible { outline: none; stroke: var(--primary-text-color, #212121); stroke-width: 2px; vector-effect: non-scaling-stroke; }
  .marker-halo, .marker { stroke-width: 4px; vector-effect: non-scaling-stroke; pointer-events: none; }
  .marker-halo { stroke: #fff; }
  .marker { stroke: #212121; stroke-width: 2px; }
  .transitions { direction: ltr; display: grid; grid-template-columns: minmax(0, 1fr); margin-bottom: 3px; }
  .transition-time {
    grid-column: 1;
    justify-self: start;
    position: relative;
    left: clamp(2.7ch, var(--position), calc(100% - 2.7ch));
    transform: translateX(-50%);
    color: var(--primary-text-color, #212121);
    font-size: .8rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .transition-marker { stroke: var(--primary-text-color, #212121); stroke-width: 1px; vector-effect: non-scaling-stroke; pointer-events: none; }
  .axis { position: relative; direction: ltr; display: flex; justify-content: space-between; font-size: .8rem; }
  .tick { position: absolute; transform: translateX(-50%); }
  .detail { color: var(--secondary-text-color, #666); font-size: .875rem; }
  .intervals { padding-inline-start: 1.3em; }
  .intervals li + li { margin-top: 3px; }
  time, dd, .axis { font-variant-numeric: tabular-nums; }
`;
