import VimeoPlayer from '@/components/vimeo-player'

export default function ModularVideoBlockResponsive({ video }) {
  return (
    <div className="relative overflow-hidden w-full">
      <VimeoPlayer video={video} className="w-full aspect-video relative block" />
    </div>
  )
}
