import { useState } from 'react';
import { Play } from 'lucide-react';

/** Click-to-load YouTube: no third-party iframe or cookies until the visitor asks for the video. */
export default function VideoEmbed({ id, title, playLabel }: { id: string; title: string; playLabel: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-[16px] bg-[#0b0c0e]">
      {on ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setOn(true)} className="group absolute inset-0 h-full w-full" aria-label={`${playLabel}: ${title}`}>
          <img src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]" />
          <span className="absolute bottom-5 left-5 inline-flex items-center gap-3 rounded-full bg-spark py-2.5 pl-3 pr-5 font-display font-semibold text-[#15171C] shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition-transform group-hover:-translate-y-0.5">
            <Play className="h-4 w-4 fill-current" /> {playLabel}
          </span>
        </button>
      )}
    </div>
  );
}
