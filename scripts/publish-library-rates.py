#!/usr/bin/env python3
"""Publish an approved quarterly PDF locally; retain earlier notices."""
import argparse, calendar, datetime, json, pathlib, shutil, os
p=argparse.ArgumentParser();p.add_argument('pdf',type=pathlib.Path);p.add_argument('--year',type=int,required=True);p.add_argument('--quarter',type=int,choices=range(1,5),required=True);p.add_argument('--issued',required=True);p.add_argument('--reference',required=True);p.add_argument('--replace',action='store_true');a=p.parse_args()
if not a.pdf.is_file():p.error('PDF not found')
with a.pdf.open('rb') as f:
 if f.read(5)!=b'%PDF-':p.error('Not a PDF')
issued=datetime.date.fromisoformat(a.issued);m=(a.quarter-1)*3+1;start=datetime.date(a.year,m,1);end=datetime.date(a.year,m+2,calendar.monthrange(a.year,m+2)[1]);ident=f'{a.year}-q{a.quarter}';root=pathlib.Path(__file__).resolve().parents[1]/'frontend/public/documents/library-rates';root.mkdir(parents=True,exist_ok=True);manifest=root/'index.json';entries=json.loads(manifest.read_text()) if manifest.exists() else [];target=root/(ident+'.pdf')
if (target.exists() or any(e['id']==ident for e in entries)) and not a.replace:p.error('Quarter already exists; use --replace only for an approved correction')
entry=dict(id=ident,title=f'{calendar.month_name[m]}–{calendar.month_name[m+2]} {a.year}',start=start.isoformat(),end=end.isoformat(),issued=issued.isoformat(),reference=a.reference,file=target.name);entries=[e for e in entries if e['id']!=ident]+[entry];entries.sort(key=lambda e:e['start'],reverse=True)
tmp=target.with_suffix('.pdf.tmp');shutil.copyfile(a.pdf,tmp);os.replace(tmp,target);mtmp=manifest.with_suffix('.tmp');mtmp.write_text(json.dumps(entries,ensure_ascii=False,indent=2)+'\n');os.replace(mtmp,manifest);print('Published',target,'; verify notice and rebuild frontend before deployment.')
