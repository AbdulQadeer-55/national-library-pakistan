import { useState } from 'react'
import { transitionUpdate } from '@/motion/transitionUpdate'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import { calendarEntries } from '@/data/calendar'
import { cultures } from '@/data/cultures'
import { patternUrl } from '@/components/culture/CulturePhoto'
import { Rise } from '@/motion/Stage'
import '@/styles/calendar.css'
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
 return <div className="nlp-calendar"><section className="news-hero"><div className="site-container"><p><Link to="/">Home</Link> / <Link to="/events">News &amp; events</Link> / Calendar</p><p className="heritage-kicker">A YEAR OF DISCOVERY</p><h1>Events calendar {year}.</h1><p>Explore dates celebrating literature, learning, national heritage and inclusive access to knowledge.</p></div></section><section className="site-container heritage-section"><aside className="cal-notice"><CalendarDays size={26} aria-hidden="true"/><div><h2>Annual observances and programme planning</h2><p>Observance dates are established dates, not confirmed events at NLP. Suggested activities are proposals only. No approved 2027 NLP programme has been supplied. Check official announcements before making travel plans.</p><a href="https://nlp.gov.pk/news_events.html" target="_blank" rel="noopener noreferrer">Official announcements <ExternalLink size={15}/></a></div></aside><div className="cal-toolbar"><div className="cal-switch"><button aria-pressed={view==='month'} onClick={()=>{setView('month');setSelected(null)}}>Month view</button><button aria-pressed={view==='year'} onClick={()=>{setView('year');setSelected(null)}}>Full year</button></div><label>Category<select value={category} onChange={e=>{setCategory(e.target.value);setSelected(null)}}>{['All','Literature','Education','Heritage','Inclusion','Digital'].map(c=><option key={c}>{c}</option>)}</select></label><label>Status<select value={status} onChange={e=>{setStatus(e.target.value);setSelected(null)}}>{['All','Observance','Confirmed NLP event'].map(c=><option key={c}>{c}</option>)}</select></label></div>{view==='month'&&<><div className="cal-monthbar"><button aria-label="Previous month" disabled={month===0} onClick={()=>changeMonth(month-1)}><ChevronLeft/></button><h2 aria-live="polite">{months[month]} {year}</h2><button aria-label="Next month" disabled={month===11} onClick={()=>changeMonth(month+1)}><ChevronRight/></button></div><nav className="cal-months" aria-label="Choose month">{months.map((m,i)=><button key={m} aria-pressed={month===i} onClick={()=>changeMonth(i)}>{m.slice(0,3)}</button>)}</nav><div className="cal-grid" aria-label={`${months[month]} dates`}>{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=><div key={d} className="cal-weekday">{d}</div>)}{Array.from({length:offset},(_,i)=><div key={'blank'+i} className="cal-blank" aria-hidden="true"/>)}{Array.from({length:count},(_,i)=>{const d=prefix+String(i+1).padStart(2,'0');const events=filtered.filter(e=>e.date===d);return <button key={d} className={`cal-day ${events.length?'has-event':''}`} aria-label={`${dateLabel(d)}, ${events.length} entries`} aria-pressed={selected===d} onClick={()=>setSelected(selected===d?null:d)}><strong>{i+1}</strong>{events.length>0&&<><span className="cal-dot"/><span className="cal-cell-title">{events[0].title}</span></>}</button>})}</div></>}<div className="cal-list-head"><h2>{selected?dateLabel(selected):view==='year'?'Full-year programme dates':`${months[month]} dates`}</h2>{selected&&<button onClick={()=>setSelected(null)}>Show all month dates</button>}</div><p role="status" className="cal-count">{shown.length} {shown.length===1?'entry':'entries'}</p><div className="cal-list">{shown.map(e=><article key={e.id} className="cal-entry"><div className="cal-date"><strong>{e.date.slice(8)}</strong><span>{months[Number(e.date.slice(5,7))-1].slice(0,3)}</span></div><div><p className="cal-meta">{e.category} · <span>{e.status}</span></p><h3>{e.title}</h3><p>{e.description}</p>{e.venue&&<p>Venue: {e.venue}</p>}{e.time&&<p>Time: {e.time}</p>}{e.proposal&&e.status==='Observance'&&<p className="cal-proposal"><strong>Suggested NLP activity (not scheduled):</strong> {e.proposal}</p>}<a href={e.source} target="_blank" rel="noopener noreferrer">Reference <ExternalLink size={14}/></a></div></article>)}</div>{!shown.length&&<p className="cal-notice">No matching calendar entries. Try a different filter or month.</p>}<div className="cal-bottom"><Link to="/events">Browse news archive <ArrowRight size={18}/></Link><a href="https://www.facebook.com/OfficialNationalLibraryofPakistan" target="_blank" rel="noopener noreferrer">Official Facebook <ExternalLink size={16}/></a></div></section></div>
}
export function CalendarHighlights() {
  const today = new Date().toISOString().slice(0, 10)
  const ahead = ordered.filter((entry) => entry.date >= today)
  const entries = (ahead.length ? ahead : ordered).slice(0, 3)
  return (
    <section className="home-calendar">
      <div className="site-container">
        <div className="band-head">
          <Rise text="Dates to look forward to" />
          <Link to="/calendar" className="pill-link">
            {year} calendar <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="calendar-cards">
          {entries.map((entry, i) => (
            <Link to="/calendar" className="calendar-card" key={entry.id} data-cursor="View">
              <span
                className="calendar-card-art"
                style={{ backgroundImage: patternUrl(cultures[i].slug) }}
                aria-hidden="true"
              >
                <b>{Number(entry.date.slice(8))}</b>
              </span>
              <h3>{entry.title}</h3>
              <p>
                <span>{dateLabel(entry.date)}</span>
                <span>{entry.status}</span>
              </p>
            </Link>
          ))}
        </div>
        <p className="calendar-note">
          Observances are established dates, not confirmed Library events.
        </p>
      </div>
    </section>
  )
}
