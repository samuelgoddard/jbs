import VimeoPlayer, { useVimeoMeta } from '@/components/vimeo-player'

const COLUMNS = {
  landscape: 'md:col-span-7 md:col-start-2',
  square: 'md:col-span-5 md:col-start-3',
}

export default function ModularVideoBlock({ video, shape = 'landscape' }) {
  const meta = useVimeoMeta(video)
  const column = meta.aspect ? (meta.aspect < 1.2 ? 'square' : 'landscape') : shape

  return (
    <div className="grid grid-cols-9 md:p-3 border-b border-white md:border-0">
      <div className={`col-span-9 ${COLUMNS[column]}`}>
        <VimeoPlayer video={video} meta={meta} fallbackAspect={shape === 'square' ? 1 : 16 / 9} />
      </div>
    </div>
  )
}
