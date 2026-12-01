import { useState, useEffect } from 'react'

export function getVimeoId(url) {
  if (!url) return null
  const match = url.match(/vimeo\.com\/(?:progressive_redirect\/playback\/|video\/)?(\d+)/) || url.match(/\/(\d{6,})/)
  return match ? match[1] : null
}

export function vimeoEmbedUrl(id) {
  return `https://player.vimeo.com/video/${id}?autoplay=1&title=0&byline=0&portrait=0&color=ffffff`
}

function useVimeoPoster(id) {
  const [poster, setPoster] = useState(null)
  useEffect(() => {
    if (!id) return
    fetch(`https://vimeo.com/api/oembed.json?url=https://vimeo.com/${id}&width=1000`)
      .then(r => r.json())
      .then(data => {
        if (data.thumbnail_url) {
          setPoster(data.thumbnail_url.replace(/_\d+/, '_1920'))
        }
      })
      .catch(() => {})
  }, [id])
  return poster
}

// Plays through Vimeo's embed rather than the direct mp4 file, so views count in Vimeo analytics.
export default function VimeoPlayer({ video, className }) {
  const id = getVimeoId(video)
  const poster = useVimeoPoster(id)
  const [playing, setPlaying] = useState(false)

  if (!id) {
    return (
      <video controls preload="metadata" className={`${className} object-cover object-center`}>
        <source src={video} type="video/mp4"/>
        Sorry. Your browser does not support the video tag.
      </video>
    )
  }

  if (playing) {
    return (
      <iframe
        src={vimeoEmbedUrl(id)}
        title="Video"
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
        className={`${className} bg-black`}
      />
    )
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label="Play video"
      className={`${className} bg-black cursor-pointer group`}
    >
      {poster && <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover object-center" />}
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-white text-black group-hover:bg-black group-hover:text-white transition-colors">
          <svg viewBox="0 0 24 24" className="w-6 h-6 md:w-7 md:h-7 ml-1" fill="currentColor" aria-hidden="true">
            <path d="M6 4l14 8-14 8z" />
          </svg>
        </span>
      </span>
    </button>
  )
}
