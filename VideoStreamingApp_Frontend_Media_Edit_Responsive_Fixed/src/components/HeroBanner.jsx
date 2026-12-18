import { Info, Play } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function HeroBanner({ video }) {
  if (!video) return null
  const background = /^https?:\/\//i.test(video.bannerName || '') ? `url(${video.bannerName})` : 'url(/cinema-backdrop.png)'
  return (
    <section className="hero-banner" style={{ backgroundImage: `linear-gradient(90deg, rgba(8,8,9,.96) 8%, rgba(8,8,9,.55) 60%, rgba(8,8,9,.9)), ${background}` }}>
      <div className="hero-content">
        <p className="eyebrow">Now on FrameHouse</p>
        <h1>{video.title}</h1>
        <p className="hero-meta">{[video.contentType?.replaceAll('_', ' '), video.releaseYear, video.ageRating].filter(Boolean).join(' / ')}</p>
        <p className="hero-description">{video.description || 'Settle in and discover your next story.'}</p>
        <div className="button-row">
          <Link className="button primary" to={`/watch/${video.videoId}`}><Play size={18} fill="currentColor" /> Play</Link>
          <Link className="button secondary" to={`/video/${video.videoId}`}><Info size={18} /> Details</Link>
        </div>
      </div>
    </section>
  )
}
