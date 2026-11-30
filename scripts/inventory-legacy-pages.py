#!/usr/bin/env python3
"""Export reviewable text and links from an authorized local Plesk website backup."""
import argparse,json,pathlib
from html.parser import HTMLParser
class Extract(HTMLParser):
 def __init__(self):super().__init__(convert_charrefs=True);self.skip=0;self.text=[];self.links=[]
 def handle_starttag(self,tag,attrs):
  if tag in ('script','style','noscript'):self.skip+=1
  if tag in ('a','img'):self.links.append(dict(attrs))
 def handle_endtag(self,tag):
  if tag in ('script','style','noscript'):self.skip=max(0,self.skip-1)
 def handle_data(self,data):
  if not self.skip and data.strip():self.text.append(' '.join(data.split()))
p=argparse.ArgumentParser();p.add_argument('backup',type=pathlib.Path);p.add_argument('--out',type=pathlib.Path,default=pathlib.Path('legacy-review.json'));a=p.parse_args();rows=[]
for f in sorted(a.backup.rglob('*')):
 if f.is_file() and f.suffix.lower() in ('.html','.htm','.xhtml'):
  parser=Extract();parser.feed(f.read_text(encoding='utf-8',errors='replace'));rows.append({'file':str(f.relative_to(a.backup)),'text':parser.text,'links':parser.links})
a.out.write_text(json.dumps(rows,ensure_ascii=False,indent=2));print(f'Exported {len(rows)} pages to {a.out}. Review for duplicate navigation, stale notices and injected links before publishing.')
