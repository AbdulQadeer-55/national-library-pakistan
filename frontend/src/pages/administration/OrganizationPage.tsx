import { Printer } from 'lucide-react'
import Organogram from '@/components/organization/Organogram'
import PostDistribution from '@/components/organization/PostDistribution'
import { Band, PageHead } from '@/components/ui/Kit'
import { listedPosts, organization } from '@/data/organization'

export default function OrganizationPage() {
  return (
    <div className="organization">
      <PageHead title="Organogram" lead="Two directorates report to the Director General. Pick a post to follow its line." crumbs={[['Departments', '/administration']]}>
        <button className="button button-quiet" type="button" onClick={() => window.print()}><span>Print chart</span><i aria-hidden="true"><Printer size={18} /></i></button>
      </PageHead>
      <section className="organization-body" aria-label="Organogram">
        <div className="wrap">
          <Organogram root={organization} />
          <p className="small">Source: National Library of Pakistan organogram.</p>
        </div>
      </section>
      <Band tone="mist" title="Thirty posts"><PostDistribution posts={listedPosts} /></Band>
    </div>
  )
}
