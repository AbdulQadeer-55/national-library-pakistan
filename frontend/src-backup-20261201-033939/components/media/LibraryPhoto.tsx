import { useState } from 'react'
import { photoCredits } from '@/data/photoCredits'
export default function LibraryPhoto({path,alt,caption,contain=false,className=''}:{path:string;alt:string;caption?:string;contain?:boolean;className?:string}){
 const [failed,setFailed]=useState(false)
 const info=photoCredits[path]
 if(failed)return null
 return <figure className={`nlp-editorial-photo ${contain?'nlp-photo-contain':''} ${className}`}><div className="nlp-photo-frame"><img src={`${import.meta.env.BASE_URL}images/${path}`} alt={alt} loading="lazy" decoding="async" onLoad={e=>{if(Math.max(e.currentTarget.naturalWidth,e.currentTarget.naturalHeight)<1200)setFailed(true)}} onError={()=>setFailed(true)}/></div><figcaption>{caption||info?.caption||alt}{info&&<> · <a href={info.source} target="_blank" rel="noopener noreferrer">{info.credit}</a> · {info.license==='CC BY-SA 4.0'?<><a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> · Resized and converted to WebP</>:info.license}</>}</figcaption></figure>
}
