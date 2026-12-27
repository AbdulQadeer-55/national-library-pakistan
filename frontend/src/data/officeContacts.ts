export type OfficeContact = { id:string; title:string; email?:string; phone?:string; path?:string; note?:string; /** The post that holds this address, in the organogram. */ post?:string }
const domain = '@nlp.gov.pk'
/** The main public number. It is also answered on holidays, in emergencies and when the Library is closed. */
export const reception = '9213928'
// postmaster@ and noreply@ are for the mail system, so they are not published.
export const officeContacts: readonly OfficeContact[] = [
 {id:'info',title:'General enquiries',email:'info'+domain,phone:reception},
 {id:'feedback',title:'Feedback and suggestions',email:'feedback'+domain,path:'/feedback'},
 {id:'support',title:'Help with this website',email:'support'+domain,path:'/accessibility'},
 {id:'dg',post:'director-general',title:'Director General',email:'directorgeneral'+domain,phone:'9202549',path:'/dg-office'},
 {id:'aps',title:'APS to Director General (Feedback & Complaints)',email:'apstodg'+domain,path:'/feedback'},
 {id:'tech',post:'technical-services',title:'Director (Technical)',email:'director.tech'+domain,phone:'9217414',path:'/administration/director-technical'},
 {id:'hrdc',post:'hrdc',title:'Director (HRDC)',email:'director.hrdc'+domain,phone:'9207456'},
 {id:'ddlib',post:'deputy-director',title:'Deputy Director (Library)',email:'dd.lib'+domain,phone:'9217414'},
 {id:'finance',post:'deputy-director-finance',title:'Deputy Director (Accounts & Finance)',email:'dd.f&a'+domain,phone:'9207447',path:'/administration/cash-accounts'},
 {id:'security',post:'security-officer',title:'Reception / Security Office',email:'securityofficer'+domain,phone:reception},
 {id:'admin',post:'establishment',title:'Assistant Director (Administration)',email:'ad.admin'+domain,phone:'9206436',path:'/administration/administration-section'},
 {id:'isbn',post:'isbn-training',title:'Assistant Director (ISBN)',email:'ad.isbn'+domain,phone:'9207456',path:'/isbn'},
 {id:'hrs',title:'Assistant Director (HRS)',email:'ad.hrs'+domain,note:'Office abbreviation retained pending confirmation.'},
 {id:'acq',post:'collection-development',title:'Assistant Director (Acquisition)',email:'ad.acq'+domain,phone:'9225422',path:'/administration/collection-development'},
 {id:'serial',post:'serial-section',title:'Assistant Director (Serial)',email:'ad.serial'+domain,phone:'9225423',path:'/administration/serial-division'},
 {id:'nbu',post:'nbu',title:'Assistant Director (National Bibliographical Unit)',email:'ad.nbu'+domain,phone:'9217657',path:'/administration/national-bibliographical-unit'},
 {id:'dbnb',post:'dbnb',title:'Assistant Director (Delivery of Books and Newspapers Branch)',email:'ad.dbnb'+domain,phone:'9225423',path:'/administration/delivery-books-newspapers'},
 {id:'conservation',post:'binding-fumigation',title:'AMO (Conservation)',email:'amo.conservation'+domain,path:'/administration/conservation'},
 {id:'computer',post:'computer-programmer',title:'Computer Programmer / Computer Section',email:'programmer'+domain,phone:'9219155',path:'/administration/computer-section'},
 {id:'readers',title:'Readers Services',phone:'9217414',path:'/administration/reader-services'},
 {id:'children',title:'Children Library Section',phone:'9202544',path:'/children-library'},
 {id:'adfinance',post:'cash-accounts',title:'Assistant Director (Accounts & Finance)',email:'ad.a&f'+domain,path:'/administration/cash-accounts'},
 {id:'research',post:'karachi',title:'Research Officer',email:'research.officer'+domain},
 {id:'analyst',post:'system-analyst',title:'System Analyst',email:'system.analyst'+domain,path:'/administration/computer-section'},
 {id:'store',post:'store-officer',title:'Store Officer',email:'store.officer'+domain},
]
export const pageOfficeIds: Readonly<Record<string,readonly string[]>> = {
 '/dg-office':['dg','aps'], '/leadership':['dg'], '/administration/director-technical':['tech'],
 '/administration/administration-section':['admin'], '/administration/cash-accounts':['finance','adfinance'],
 '/administration/national-bibliographical-unit':['nbu'], '/bibliography':['nbu'],
 '/administration/serial-division':['serial'], '/administration/delivery-books-newspapers':['dbnb'], '/legal-deposit':['dbnb'],
 '/administration/collection-development':['acq'], '/administration/conservation':['conservation'],
 '/administration/reader-services':['readers'], '/rules':['readers'],
 '/administration/computer-section':['analyst','computer'], '/accessibility':['support'], '/isbn':['isbn'], '/children-library':['children'],
 '/careers':['admin'], '/manuscripts':['readers'], '/administration/rare-books':['readers'], '/newspapers':['serial'],
 '/administration/record-creation':['tech'], '/administration/digital-information':['readers'], '/developer':['computer'],
}
/** A mail link. Some of the Library's addresses hold an "&", which a link must encode. */
export const mailto = (email: string) => 'mailto:' + encodeURIComponent(email).replace('%40', '@')
