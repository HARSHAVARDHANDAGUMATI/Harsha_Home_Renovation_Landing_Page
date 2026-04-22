import { cx } from '../../utils/helpers'

export default function Button({
  children,
  variant = 'primary',
  className = '',
  as = 'button',
  ...props
}) {
  const Element = as
  return (
    <Element className={cx('btn ripple', `btn-${variant}`, className)} {...props}>
      {children}
    </Element>
  )
}
