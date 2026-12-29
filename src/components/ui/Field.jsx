import styles from './Field.module.css'

function Field({ label, name, error, as: Control = 'input', ...props }) {
  return (
    <div className={styles.field}>
      <label htmlFor={name}>{label}</label>
      <Control
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        {...props}
      />
      {error && <p id={`${name}-error`} className={styles.error}>{error}</p>}
    </div>
  )
}

export default Field
