const Logo = () => (
  <span className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight text-ink">
    <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true" className="shrink-0">
      <rect width="32" height="32" rx="6" className="fill-ink" />
      <path
        d="M7 10l3.4 12h.2L14 12.6h.1l3.4 9.4h.2L21 10"
        fill="none"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-page"
      />
      <rect x="22.5" y="20" width="3.5" height="3.5" rx="1" fill="#2BC0F9" />
    </svg>
    <span>
      WiseApps<span className="text-muted"> AI</span>
    </span>
  </span>
)

export default Logo
