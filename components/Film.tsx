"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const rows = [
  [
    {
      "name": "82cddfb6-1ca9-41fa-ac71-ccffef5b71cc.JPG",
      "width": 1600,
      "height": 900
    },
    {
      "name": "ba39a604-5a19-41f6-a3e0-106cf65baa8b.JPG",
      "width": 1600,
      "height": 960
    },
    {
      "name": "cf206d5e-a623-4cf6-9dd2-06d03a3b4f2e.JPG",
      "width": 1600,
      "height": 959
    }
  ],
  [
    {
      "name": "42edd021-2e4d-4755-a571-6491de7ddc4f.JPG",
      "width": 1080,
      "height": 1350
    },
    {
      "name": "78ea0731-f8d0-4e7a-8320-995102eddc16.JPG",
      "width": 900,
      "height": 1600
    }
  ],
  [
    {
      "name": "1cf3ef0e-1afb-484b-abdc-21ced0f2c991.JPG",
      "width": 900,
      "height": 1600
    },
    {
      "name": "2374cc29-49cb-4ef5-9edb-34c2a2b729b6.JPG",
      "width": 900,
      "height": 1600
    },
    {
      "name": "2ac73b18-8e21-4cb7-8474-c1e71622b545.JPG",
      "width": 1080,
      "height": 1350
    },
    {
      "name": "2ae66557-6394-4f6f-8c97-d7207a50cc0f.JPG",
      "width": 900,
      "height": 1600
    }
  ],
  [
    {
      "name": "c5213e0f-c820-4ab7-9ea4-df298327b419.JPG",
      "width": 900,
      "height": 1600
    },
    {
      "name": "d0476a78-8cca-4469-9752-4837ed70213c.JPG",
      "width": 900,
      "height": 1600
    },
    {
      "name": "db7153e8-00d4-4ec0-bd3d-362bf69f3249.JPG",
      "width": 1122,
      "height": 1402
    }
  ]
];

function Frame({ poster }: { poster: {name:string;width:number;height:number} }) {
 return <div className="v-poster" style={{aspectRatio:poster.width / poster.height}}>
 {/* eslint-disable-next-line @next/next/no-img-element -- supplied local poster art */}
 <img src={"/media/hero-posters/"+encodeURIComponent(poster.name)} width={poster.width} height={poster.height} alt="" draggable={false}/>
 </div>;
}

export function Background() {
  const wall = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [staticWall, setStaticWall] = useState(false);

  useEffect(() => {
    const element = wall.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    let visible = false;

    function sync() {
      const still = Boolean(motion.matches || saveData);
      setStaticWall(still);
      const play = visible && !paused && !document.hidden && !still;
      element.dataset.playing = String(play);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, [paused]);

  return (
    <div className="v-back" ref={wall}>
      <div className="v-poster-wall" aria-hidden="true">
 {rows.map((row,index)=><div className="v-poster-column" key={index}>
 <div className="v-poster-track"><div className="v-poster-group">{row.map(poster=><Frame poster={poster} key={poster.name}/>)}</div></div>
 </div>)}
 </div>
      {!staticWall && <button type="button" aria-label={(paused ? "Play" : "Pause") + " background motion"}
        onClick={() => setPaused(value => !value)}>
        {paused ? <Play size={17} /> : <Pause size={17} />}
      </button>}
    </div>
  );
}
