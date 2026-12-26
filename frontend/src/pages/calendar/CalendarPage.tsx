import { useState } from 'react'
import { transitionUpdate } from '@/motion/transitionUpdate'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { calendarEntries } from '@/data/calendar'
import { Band, Button, Notice, PageHead } from '@/components/ui/Kit'
const year=2027
const months=Array.from({length:12},(_,i)=>new Date(Date.UTC(year,i,1)).toLocaleDateString('en-GB',{month:'long',timeZone:'UTC'}))
const dateLabel=(s:string)=>new Date(s+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})
const ordered=[...calendarEntries].sort((a,b)=>a.date.localeCompare(b.date))
export default function CalendarPage(){
 const [month,setMonth]=useState(0),[view,setView]=useState<'month'|'year'>('month'),[category,setCategory]=useState('All'),[status,setStatus]=useState('All'),[selected,setSelected]=useState<string|null>(null)
 const prefix=`${year}-${String(month+1).padStart(2,'0')}-`
 const filtered=ordered.filter(e=>(category==='All'||e.category===category)&&(status==='All'||e.status===status))
 const shown=filtered.filter(e=>(view==='year'||e.date.startsWith(prefix))&&(!selected||e.date===selected))
 const offset=(new Date(Date.UTC(year,month,1)).getUTCDay()+6)%7
 const count=new Date(Date.UTC(year,month+1,0)).getUTCDate()
 function changeMonth(m:number){transitionUpdate(()=>{setMonth(m);setSelected(null)})}
 return (
  <div className="calendar">
   <PageHead title={`${year}, day by day`} here="Calendar" crumbs={[['News & events','/events']]} lead="Dates that celebrate books, learning, heritage and access to knowledge." />
   <section className="band"><div className="wrap">
    <div className="calendar-tools">
     <div className="switch" role="group" aria-label="View">
      <button type="button" aria-pressed={view==='month'} onClick={()=>{setView('month');setSelected(null)}}>Month</button>
      <button type="button" aria-pressed={view==='year'} onClick={()=>{setView('year');setSelected(null)}}>Full year</button>
     </div>
     <label className="field">Category<select value={category} onChange={e=>{setCategory(e.target.value);setSelected(null)}}>{['All','Literature','Education','Heritage','Inclusion','Digital'].map(c=><option key={c}>{c}</option>)}</select></label>
     <label className="field">Status<select value={status} onChange={e=>{setStatus(e.target.value);setSelected(null)}}>{['All','Observance','Confirmed NLP event'].map(c=><option key={c}>{c}</option>)}</select></label>
    </div>
    {view==='month'&&<>
     <div className="calendar-month">
      <button type="button" aria-label="Previous month" disabled={month===0} onClick={()=>changeMonth(month-1)}><ChevronLeft aria-hidden="true"/></button>
      <h2 aria-live="polite">{months[month]} {year}</h2>
      <button type="button" aria-label="Next month" disabled={month===11} onClick={()=>changeMonth(month+1)}><ChevronRight aria-hidden="true"/></button>
     </div>
     <nav className="calendar-months" aria-label="Choose month">{months.map((m,i)=><button type="button" key={m} aria-pressed={month===i} onClick={()=>changeMonth(i)}>{m.slice(0,3)}</button>)}</nav>
     <div className="calendar-grid" role="group" aria-label={`${months[month]} dates`}>
      {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=><div key={d} className="calendar-weekday">{d}</div>)}
      {Array.from({length:offset},(_,i)=><div key={'blank'+i} aria-hidden="true"/>)}
      {Array.from({length:count},(_,i)=>{const d=prefix+String(i+1).padStart(2,'0');const events=filtered.filter(e=>e.date===d);return <button type="button" key={d} data-event={events[0]?.category} aria-label={`${dateLabel(d)}, ${events.length} entries`} aria-pressed={selected===d} onClick={()=>setSelected(selected===d?null:d)}><strong>{i+1}</strong>{events.length>0&&<span>{events[0].title}</span>}</button>})}
     </div>
    </>}
    <div className="calendar-list-head"><h2>{selected?dateLabel(selected):view==='year'?`All of ${year}`:`In ${months[month]}`}</h2><p role="status" className="small">{shown.length} {shown.length===1?'entry':'entries'}</p>{selected&&<button type="button" className="text-link" onClick={()=>setSelected(null)}>Show the whole month</button>}</div>
    <ul className="calendar-list">{shown.map(e=><li key={e.id} data-event={e.category}>
     <time dateTime={e.date}><strong>{Number(e.date.slice(8))}</strong>{months[Number(e.date.slice(5,7))-1].slice(0,3)}</time>
     <div><h3>{e.title}</h3><p>{e.description}</p>{e.venue&&<p>Venue: {e.venue}</p>}{e.time&&<p>Time: {e.time}</p>}{e.proposal&&e.status==='Observance'&&<p className="small">Suggested activity, not scheduled: {e.proposal}.</p>}</div>
     <p className="small">{e.category}<br/>{e.status}<br/><a href={e.source} target="_blank" rel="noopener noreferrer">Reference <ArrowUpRight size={14} aria-hidden="true"/></a></p>
    </li>)}</ul>
    {!shown.length&&<p>No matching calendar entries. Try another month or filter.</p>}
    <Notice title="Observances are not Library events">These are established dates. No Library programme for {year} has been confirmed here yet, so check the official announcements before you travel.</Notice>
    <div className="actions"><Button to="https://nlp.gov.pk/news_events.html">Official announcements</Button><Button to="/events" look="quiet">News archive</Button></div>
   </div></section>
  </div>
 )
}
export function CalendarHighlights() {
  const today = new Date().toISOString().slice(0, 10)
  const ahead = ordered.filter((entry) => entry.date >= today)
  const entries = (ahead.length ? ahead : ordered).slice(0, 4)
  return (
    <Band title="Dates to look forward to" tone="gold" className="home-calendar" action={<Button to="/calendar" look="quiet">{`${year} calendar`}</Button>}>
      <ul>
        {entries.map((entry) => (
          <li key={entry.id} data-reveal>
            <Link to="/calendar">
              <time dateTime={entry.date}><strong>{Number(entry.date.slice(8))}</strong>{months[Number(entry.date.slice(5, 7)) - 1]}</time>
              <h3>{entry.title}</h3>
            </Link>
          </li>
        ))}
      </ul>
      <p className="small">Observances are established dates, not confirmed Library events.</p>
    </Band>
  )
}
