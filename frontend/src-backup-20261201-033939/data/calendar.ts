export type CalendarEntry = { id:string; date:string; title:string; category:'Literature'|'Education'|'Heritage'|'Inclusion'|'Digital'; status:'Observance'|'Confirmed NLP event'; description:string; source:string; proposal?:string; venue?:string; time?:string }
const un='https://www.un.org/en/observances/list-days-weeks'
const unesco='https://www.unesco.org/en/days'
const nlp='https://nlp.gov.pk/about_nlp.html'
const national='https://nlp.gov.pk/news_events.html'
function day(date:string,title:string,category:CalendarEntry['category'],description:string,source:string,proposal:string):CalendarEntry{return {id:date+'-'+title.toLowerCase().replace(/[^a-z]+/g,'-'),date,title,category,status:'Observance',description,source,proposal}}
export const calendarEntries:CalendarEntry[]=[
 day('2027-01-04','World Braille Day','Inclusion','Annual observance promoting accessible written communication.',un,'Accessible reading resources demonstration'),
 day('2027-01-24','International Day of Education','Education','Annual observance recognising the role of education.',un,'Research orientation for students'),
 day('2027-02-11','International Day of Women and Girls in Science','Education','Annual observance supporting participation in science.',un,'Science reading and research session'),
 day('2027-02-21','International Mother Language Day','Literature','Annual observance of linguistic and cultural diversity.',unesco,'Regional language book exhibition'),
 day('2027-03-08','International Women’s Day','Inclusion','Annual international observance.',un,'Women writers and scholars exhibition'),
 day('2027-03-21','World Poetry Day','Literature','Annual celebration of poetry and linguistic expression.',unesco,'Poetry reading and literary discussion'),
 day('2027-03-23','Pakistan Day','Heritage','National commemoration of the Pakistan Resolution.', 'https://heritage.pakistan.gov.pk/','Historical publications exhibition'),
 day('2027-04-23','World Book and Copyright Day','Literature','Annual UNESCO observance celebrating books, reading and copyright.','https://www.unesco.org/en/days/world-book-and-copyright','Book exhibition and copyright awareness session'),
 day('2027-05-03','World Press Freedom Day','Literature','Annual observance of press freedom.',unesco,'Newspaper archive showcase'),
 day('2027-06-20','World Refugee Day','Inclusion','Annual international observance of the rights and experiences of refugees.',un,'Literature and cultural understanding reading display'),
 day('2027-07-15','World Youth Skills Day','Education','Annual observance highlighting skills development for young people.',un,'Digital research skills workshop'),
 day('2027-08-12','International Youth Day','Education','Annual observance recognising young people’s contributions.',un,'Student research and reading programme'),
 day('2027-08-14','Independence Day of Pakistan','Heritage','National commemoration of independence.', 'https://heritage.pakistan.gov.pk/','Pakistan history book exhibition'),
 day('2027-08-24','NLP inauguration anniversary','Heritage','Anniversary of the Islamabad library’s formal inauguration on 24 August 1993.',nlp,'Institutional heritage exhibition'),
 day('2027-09-08','International Literacy Day','Education','Annual observance promoting literacy.',unesco,'Reading and literacy campaign'),
 day('2027-09-28','International Day for Universal Access to Information','Digital','Annual observance promoting access to information.',un,'Digital library and catalogue awareness session'),
 day('2027-09-30','International Translation Day','Literature','Annual observance recognising translation and multilingual communication.',un,'Translation and multilingual literature display'),
 day('2027-10-11','International Day of the Girl Child','Inclusion','Annual observance of girls’ rights and opportunities.',un,'Girls’ reading and learning session'),
 day('2027-11-09','Iqbal Day','Heritage','Annual commemoration of Allama Iqbal’s birth. NLP has previously held related exhibitions.',national,'Iqbal poetry and philosophy exhibition'),
 day('2027-11-20','World Children’s Day','Education','Annual observance of children’s rights.',un,'Children’s storytelling and reading session'),
 day('2027-12-03','International Day of Persons with Disabilities','Inclusion','Annual observance promoting inclusion and accessibility.',un,'Accessible library services awareness session'),
 day('2027-12-25','Quaid-e-Azam Day','Heritage','Annual commemoration of Muhammad Ali Jinnah’s birth. NLP has previously held related exhibitions.',national,'Quaid-e-Azam archival and book exhibition'),
]
// Add approved NLP programmes here as separate entries with status 'Confirmed NLP event', a specific official announcement URL, venue and time when known. Never change an observance into a confirmed event without approval.
