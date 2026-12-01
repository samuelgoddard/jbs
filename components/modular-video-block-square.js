import VimeoPlayer from '@/components/vimeo-player'

export default function ModularVideoBlock({ video }) {
  return (
    <div className="grid grid-cols-9 md:p-3 border-b border-white md:border-0">
      <div className="col-span-9 md:col-span-5 md:col-start-3">
        <VimeoPlayer video={video} className="w-full h-[100vw] md:h-[54vw] relative z-10 block" />
      </div>
    </div>
  )
}
