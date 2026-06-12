import { useMagneticHover } from '@/hooks/useMagneticHover'

export function Button({ children, variant = 'primary', size = 'md', href, onClick, className = '', type = 'button', ...props }) {
  const magneticRef = useMagneticHover(0.2)

  const baseStyles = 'relative inline-flex items-center justify-center font-body font-medium tracking-wider uppercase transition-all duration-300 cursor-pointer overflow-hidden group'

  const variants = {
    primary: 'bg-forest-500 text-cream hover:bg-forest-400 border border-forest-500 hover:border-forest-400',
    ghost: 'bg-transparent text-cream border border-cream/30 hover:border-cream/60 hover:bg-cream/5',
    copper: 'bg-copper text-forest-950 hover:bg-gold border border-copper hover:border-gold',
  }

  const sizes = {
    sm: 'px-5 py-2.5 text-xs',
    md: 'px-7 py-3.5 text-sm',
    lg: 'px-10 py-4.5 text-base',
  }

  const combinedClass = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return (
      <a ref={magneticRef} href={href} className={combinedClass} {...props}>
        <span className="relative z-10">{children}</span>
      </a>
    )
  }

  return (
    <button ref={magneticRef} type={type} onClick={onClick} className={combinedClass} {...props}>
      <span className="relative z-10">{children}</span>
    </button>
  )
}
