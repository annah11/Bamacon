const formatter = new Intl.NumberFormat('en-US')

interface CounterProps {
  value: number
  suffix?: string
  className?: string
}

export function Counter({ value, suffix = '', className }: CounterProps) {
  return (
    <span className={className}>
      <span>{formatter.format(value)}</span>
      <span className="text-gold">{suffix}</span>
    </span>
  )
}
