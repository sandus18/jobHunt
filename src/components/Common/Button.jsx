import React from 'react'

const Button = ({
  children,
  variant = 'jh-primary',
  type = 'button',
  onClick,
  className = '',
  disabled = false,
  icon,
  size,
}) => {
  const sizeClass = size ? `btn-${size}` : ''
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-${variant} ${sizeClass} d-inline-flex align-items-center justify-content-center gap-2 ${className}`}
    >
      {icon && <i className={`bi ${icon}`}></i>}
      {children}
    </button>
  )
}

export default Button
