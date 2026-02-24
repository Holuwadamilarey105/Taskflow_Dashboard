import styles from './ProgressRing.module.css';

export default function ProgressRing({ 
  progress, 
  size = 80, 
  strokeWidth = 8,
  color = 'var(--primary)',
  bgColor = 'var(--surface-elevated)',
  showPercentage = true,
  label = ''
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;
  
  return (
    <div className={styles.container} style={{ width: size, height: size }}>
      <svg 
        className={styles.ring}
        width={size} 
        height={size}
      >
        <circle
          className={styles.background}
          stroke={bgColor}
          strokeWidth={strokeWidth}
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          className={styles.progress}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          style={{
            strokeDasharray: circumference,
            strokeDashoffset: offset
          }}
        />
      </svg>
      <div className={styles.content}>
        {showPercentage && (
          <span className={styles.percentage}>{Math.round(progress)}%</span>
        )}
        {label && <span className={styles.label}>{label}</span>}
      </div>
    </div>
  );
}

