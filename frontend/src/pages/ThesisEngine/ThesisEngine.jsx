import { useState } from 'react';
import Card from '../../components/Card/Card';
import {
  thesisConfig as initialThesis,
  sectorOptions,
  geographyOptions,
  stageOptions,
  riskOptions,
} from '../../data/thesis';
import styles from './ThesisEngine.module.css';

export default function ThesisEngine() {
  const [sectors, setSectors] = useState(initialThesis.sectors);
  const [geographies, setGeographies] = useState(initialThesis.geography);
  const [stage, setStage] = useState(initialThesis.stage);
  const [checkSize, setCheckSize] = useState(initialThesis.checkSizeValue);
  const [ownershipMin, setOwnershipMin] = useState(initialThesis.ownershipMin);
  const [ownershipMax, setOwnershipMax] = useState(initialThesis.ownershipMax);
  const [riskAppetite, setRiskAppetite] = useState(initialThesis.riskAppetite);
  const [saved, setSaved] = useState(false);

  function toggleSector(s) {
    setSectors((prev) =>
      prev.includes(s) ? prev.filter((item) => item !== s) : [...prev, s]
    );
  }

  function toggleGeography(g) {
    setGeographies((prev) =>
      prev.includes(g) ? prev.filter((item) => item !== g) : [...prev, g]
    );
  }

  async function handleSave(e) {
    e.preventDefault();
    try {
      await window.api.updateThesis({
        sectors,
        geography: geographies,
        stage,
        checkSizeValue: checkSize,
        ownershipMin,
        ownershipMax,
        riskAppetite
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error("Failed to update thesis:", err);
    }
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Thesis Engine Strategy</h1>

      <Card>
        <form className={styles.form} onSubmit={handleSave}>
          {/* Target Sectors */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Target Sectors</label>
            <div className={styles.chipGroup}>
              {sectorOptions.map((s) => {
                const isActive = sectors.includes(s);
                return (
                  <button
                    type="button"
                    key={s}
                    className={`${styles.chip} ${isActive ? styles.chipActive : ''}`}
                    onClick={() => toggleSector(s)}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Geography */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Geography Focus</label>
            <div className={styles.chipGroup}>
              {geographyOptions.map((g) => {
                const isActive = geographies.includes(g);
                return (
                  <button
                    type="button"
                    key={g}
                    className={`${styles.chip} ${isActive ? styles.chipActive : ''}`}
                    onClick={() => toggleGeography(g)}
                  >
                    {g}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Company Stage */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Target Stage</label>
            <div className={styles.radioGroup}>
              {stageOptions.map((st) => {
                const isActive = stage === st;
                return (
                  <button
                    type="button"
                    key={st}
                    className={`${styles.radioBtn} ${isActive ? styles.radioBtnActive : ''}`}
                    onClick={() => setStage(st)}
                  >
                    {st}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Check Size */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Target Check Size</label>
            <div className={styles.sliderGroup}>
              <input
                type="range"
                min="50000"
                max="1000000"
                step="50000"
                value={checkSize}
                onChange={(e) => setCheckSize(Number(e.target.value))}
                className={styles.slider}
              />
              <span className={styles.sliderValue}>
                ${(checkSize / 1000).toFixed(0)}k
              </span>
            </div>
          </div>

          {/* Ownership Target Range */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Ownership Target Range</label>
            <div style={{ display: 'flex', gap: 'var(--space-6)', flexWrap: 'wrap' }}>
              <div className={styles.sliderGroup} style={{ flex: 1, minWidth: '200px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>Min:</span>
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={ownershipMin}
                  onChange={(e) => setOwnershipMin(Math.min(Number(e.target.value), ownershipMax))}
                  className={styles.slider}
                />
                <span className={styles.sliderValue}>{ownershipMin}%</span>
              </div>
              <div className={styles.sliderGroup} style={{ flex: 1, minWidth: '200px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>Max:</span>
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={ownershipMax}
                  onChange={(e) => setOwnershipMax(Math.max(Number(e.target.value), ownershipMin))}
                  className={styles.slider}
                />
                <span className={styles.sliderValue}>{ownershipMax}%</span>
              </div>
            </div>
          </div>

          {/* Risk Appetite */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Risk Appetite Tolerance</label>
            <div className={styles.radioGroup}>
              {riskOptions.map((ro) => {
                const isActive = riskAppetite === ro;
                return (
                  <button
                    type="button"
                    key={ro}
                    className={`${styles.radioBtn} ${isActive ? styles.radioBtnActive : ''}`}
                    onClick={() => setRiskAppetite(ro)}
                  >
                    {ro}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className={styles.actions}>
            {saved && (
              <span style={{
                color: 'var(--color-success)',
                fontSize: '0.8125rem',
                alignSelf: 'center',
                marginRight: 'var(--space-2)',
              }}>
                ✓ Strategy configuration saved successfully
              </span>
            )}
            <button type="submit" className={styles.saveBtn}>
              Save Strategy
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
}
