"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play, X, Image as ImageIcon } from "lucide-react";
import posterMap from "../data/video-posters.json";

export function MediaDialog({ src, title, video = true }: { src: string; title: string; video?: boolean }) {
  const [open,setOpen] = useState(false);
  const [error,setError] = useState(false);
  const [loading,setLoading] = useState(true);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const posters: Record<string,string> = posterMap;
  const poster = posters[src];
  useEffect(() => {
    if (!open) return;
    const node = dialog.current;
    if (!node) return;
    node.showModal();
    const pause = () => { if (document.hidden) player.current?.pause(); };
    document.addEventListener("visibilitychange",pause);
    return () => { document.removeEventListener("visibilitychange",pause); if (node.open) node.close(); trigger.current?.focus(); };
  },[open]);
  function close() { player.current?.pause(); setOpen(false); }
  return <>
    <button ref={trigger} type="button" className="v2-media-trigger" aria-label={video ? "Play "+title : "View "+title} onClick={()=>{setError(false);setLoading(true);setOpen(true);}}>
      {video && poster ? <Image src={poster} alt="" fill sizes="(max-width: 650px) 50vw, 30vw" className="v2-media-poster"/> : !video ? <Image src={src} alt={title} fill sizes="(max-width: 650px) 50vw, 40vw" className="v2-media-poster"/> : <span className="v2-media-placeholder"><Play size={28} aria-hidden="true"/><span>{title}</span></span>}
      {(poster || !video) && <span className="v2-media-badge">{video ? <Play size={18}/> : <ImageIcon size={18}/>}</span>}
    </button>
    {open && <MediaModalContent dialog={dialog} player={player} close={close} src={src} title={title} video={video} poster={poster} error={error} loading={loading} setError={setError} setLoading={setLoading}/>}
  </>;
}

import { createPortal } from "react-dom";
import type { RefObject } from "react";
function MediaModalContent({dialog,player,close,src,title,video,poster,error,loading,setError,setLoading}: {dialog: RefObject<HTMLDialogElement|null>;player:RefObject<HTMLVideoElement|null>;close:()=>void;src:string;title:string;video:boolean;poster?:string;error:boolean;loading:boolean;setError:(v:boolean)=>void;setLoading:(v:boolean)=>void}) {
  return createPortal(<dialog ref={dialog} className="v2-media-dialog" aria-label={title} onCancel={event=>{event.preventDefault();close();}} onClick={event=>{if(event.target===event.currentTarget)close();}}><div className="v2-dialog-content"><div className="v2-dialog-header"><h2>{title}</h2><button type="button" onClick={close} aria-label="Close preview" autoFocus><X size={22}/></button></div>{video ? <><video ref={player} src={src} poster={poster} controls playsInline autoPlay preload="metadata" onLoadedData={()=>setLoading(false)} onError={()=>{setLoading(false);setError(true);}} aria-label={title}/>{loading && !error && <p role="status">Loading video…</p>}</> : <div className="v2-photo-modal"><Image src={src} alt={title} fill sizes="90vw" style={{objectFit:"contain"}} onError={()=>setError(true)}/></div>}{error && <p role="alert">This media could not be loaded. <a href={src} target="_blank" rel="noreferrer">Open original file</a>.</p>}</div></dialog>,document.body);
}
