import VimeoPlayer, { useVimeoMeta } from '@/components/vimeo-player'

export default function ModularVideoBlockResponsive({ video }) {
  const meta = useVimeoMeta(video)
  return (
    <div className="relative overflow-hidden w-full">
      <VimeoPlayer video={video} meta={meta} />
    </div>
  )
}
