import { Link } from 'react-router-dom'

/**
 * CTAButton — reusable call-to-action button
 * @param {string} to - router link path (optional)
 * @param {string} href - external link (optional)
 * @param {string} variant - 'gold' | 'outline-gold' | 'outline-white'
 * @param {string} label - button text
 * @param {string} icon - bootstrap icon name (optional)
 */
export default function CTAButton({ to, href, variant = 'gold', label, icon, onClick, className = '' }) {
  const cls = `btn-${variant} ${className}`

  if (href) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {icon && <i className={`bi bi-${icon} me-2`} />}
        {label}
      </a>
    )
  }

  if (to) {
    return (
      <Link to={to} className={cls}>
        {icon && <i className={`bi bi-${icon} me-2`} />}
        {label}
      </Link>
    )
  }

  return (
    <button className={cls} onClick={onClick}>
      {icon && <i className={`bi bi-${icon} me-2`} />}
      {label}
    </button>
  )
}
