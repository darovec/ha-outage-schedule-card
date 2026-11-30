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
  .muted, dt { color: var(--secondary-text-color, #666); }
  .track { display: block; width: 100%; height: 28px; overflow: hidden; }
  .segment { cursor: pointer; }
  .segment.on { fill: var(--success-color, #388e3c); }
  .segment.off { fill: var(--error-color, #d32f2f); }
  .segment.unknown { fill: var(--disabled-text-color, #858585); }
  .segment:focus-visible { outline: none; stroke: var(--primary-text-color, #212121); stroke-width: 2px; vector-effect: non-scaling-stroke; }
  .marker-halo, .marker { stroke-width: 4px; vector-effect: non-scaling-stroke; pointer-events: none; }
  .marker-halo { stroke: #fff; }
  .marker { stroke: #212121; stroke-width: 2px; }
  .timeline {
    direction: ltr;
    overflow: hidden;
    border: 1px solid var(--divider-color, #d9d9d9);
    border-radius: 6px;
  }
  .hour-grid { display: flex; background: var(--secondary-background-color, transparent); }
  .hour {
    box-sizing: border-box;
    flex: 0 0 auto;
    min-width: 0;
    display: grid;
    place-items: center;
    box-shadow: inset 1px 0 var(--divider-color, #d9d9d9);
    color: var(--secondary-text-color, #666);
    font-size: .65rem;
    line-height: 1;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    writing-mode: vertical-rl;
    padding-block: 0;
    padding-inline: 5px;
  }
  .hour:first-child { box-shadow: none; }
  .hour-divider {
    stroke: var(--primary-text-color, #212121);
    opacity: .38;
    vector-effect: non-scaling-stroke;
    pointer-events: none;
  }
  .detail { color: var(--secondary-text-color, #666); font-size: .875rem; }
  .intervals { padding-inline-start: 1.3em; }
  .intervals li + li { margin-top: 3px; }
  time, dd { font-variant-numeric: tabular-nums; }
`;
