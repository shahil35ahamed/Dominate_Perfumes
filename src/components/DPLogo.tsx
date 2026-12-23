interface DPLogoProps {
  className?: string
  showText?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export function DPLogo({ className = '', showText = true, size = 'md' }: DPLogoProps) {
  const iconSizes = {
    sm: 'h-9 w-9',
    md: 'h-11 w-11',
    lg: 'h-24 w-24',
  }

  return (
    <div className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      <img
        src="/images/dp-logo.png"
        alt="DOMINATE PERFUMES"
        className={`${iconSizes[size]} shrink-0 rounded-full object-cover ring-1 ring-[#c8a96e]/30`}
      />
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-[22px] tracking-[0.06em] text-[#f2eee7]">
            Dominate
          </span>
          <span className="font-sans text-[9px] tracking-[0.34em] text-[#9c968c] mt-0.5 uppercase">
            Perfumes
          </span>
        </div>
      )}
    </div>
  )
}
