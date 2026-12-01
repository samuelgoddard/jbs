import VimeoPlayer from '@/components/vimeo-player'

export default function ModularVideoBlock({ video }) {
  return (
    <div className="grid grid-cols-9 md:p-3 border-b border-white md:border-0">
      <div className="col-span-9 md:col-span-7 md:col-start-2 relative overflow-hidden">
        <VimeoPlayer video={video} className="w-full h-[66vw] md:h-[44vw] relative z-10 block" />
      </div>
    </div>
  )
}
