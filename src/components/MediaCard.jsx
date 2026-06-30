export default function MediaCard({ image, title, subtitle, className = '', isActive = false, style = {}, children }) {
  return (
    <article className={`media-card group ${className} ${isActive ? 'is-active' : 'is-inactive'}`} style={style}>
      <img className="media-card-img" src={image} alt="" loading="lazy" onError={(event) => { event.currentTarget.hidden = true }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-white/5 opacity-90" />
      <div className="relative z-10 mt-auto">
        <p className="text-2xl font-black tracking-wide">{title}</p>
        {subtitle && <p className="mt-1 text-xs font-semibold uppercase tracking-[0.22em] text-white/70">{subtitle}</p>}
        {children}
      </div>
    </article>
  )
}
