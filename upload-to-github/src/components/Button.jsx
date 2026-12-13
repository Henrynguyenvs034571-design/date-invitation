import { motion } from 'framer-motion'

const styles = {
  primary:
    'bg-wine text-cream shadow-[0_10px_30px_-10px_rgb(124_31_45/0.6)] hover:bg-wine-dark hover:shadow-[0_16px_40px_-12px_rgb(124_31_45/0.7)]',
  secondary:
    'bg-paper/70 text-wine ring-1 ring-wine/30 backdrop-blur-sm hover:bg-paper hover:ring-wine/60',
  quiet: 'text-muted underline decoration-rose underline-offset-4 hover:text-wine hover:decoration-wine',
}

/**
 * Pill button with a soft lift + sheen on hover. Renders an <a> when `href` is given.
 */
export default function Button({ variant = 'primary', href, className = '', children, ...props }) {
  const Comp = href ? motion.a : motion.button
  const isQuiet = variant === 'quiet'
  return (
    <Comp
      href={href}
      whileHover={isQuiet ? undefined : { y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={[
        'group relative inline-flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full font-sans transition-[background-color,box-shadow,color] duration-300',
        isQuiet ? 'px-2 py-1 text-sm' : 'min-h-12 px-7 py-3 text-[0.95rem] font-normal tracking-wide',
        styles[variant],
        className,
      ].join(' ')}
      {...(href ? {} : { type: 'button' })}
      {...props}
    >
      {!isQuiet && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
        />
      )}
      <span className="relative inline-flex items-center gap-2.5">{children}</span>
    </Comp>
  )
}
