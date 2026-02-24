import styles from './Button.module.css';

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'medium',
  icon: Icon,
  iconPosition = 'left',
  disabled = false,
  fullWidth = false,
  onClick,
  type = 'button',
  className = ''
}) {
  const classes = [
    styles.button,
    styles[variant],
    styles[size],
    fullWidth && styles.fullWidth,
    disabled && styles.disabled,
    className
  ].filter(Boolean).join(' ');
  
  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
    >
      {Icon && iconPosition === 'left' && (
        <Icon size={size === 'small' ? 14 : 18} className={styles.iconLeft} />
      )}
      {children && <span>{children}</span>}
      {Icon && iconPosition === 'right' && (
        <Icon size={size === 'small' ? 14 : 18} className={styles.iconRight} />
      )}
    </button>
  );
}

