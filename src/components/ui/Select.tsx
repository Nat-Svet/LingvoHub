import type { SelectHTMLAttributes } from 'react'

interface Option {
  value: string
  label: string
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  options: Option[]
  error?: string
}

export function Select({
  label,
  id,
  options,
  error,
  className = '',
  ...props
}: SelectProps) {
  const selectId = id ?? props.name
  return (
    <label className="block space-y-1.5" htmlFor={selectId}>
      <span className="text-sm font-medium text-ink">{label}</span>
      <select
        id={selectId}
        className={`touch-target w-full appearance-none rounded-xl border bg-surface-elevated bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat px-4 pr-10 text-base text-ink outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 ${
          error ? 'border-red-400' : 'border-surface-muted'
        } ${className}`}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23475569' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
        }}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error ? <span className="text-sm text-red-600">{error}</span> : null}
    </label>
  )
}
