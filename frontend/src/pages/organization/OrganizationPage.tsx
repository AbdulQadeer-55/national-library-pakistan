import { Printer } from 'lucide-react'
import { Link } from 'react-router-dom'
import OrganizationChart from '@/components/organization/OrganizationChart'
import PostDistribution from '@/components/organization/PostDistribution'
import { listedPosts, organization } from '@/data/organization'

export default function OrganizationPage() {
  return (
    <div className="org-page">
      <section className="nlp-page-hero">
        <div className="site-container">
          <nav aria-label="Breadcrumb" className="org-breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/administration">Administration</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Organizational Structure</span>
          </nav>
          <h1>Organizational Structure</h1>
        </div>
      </section>
      <div className="site-container org-body">
        <section
          className="org-section"
          aria-labelledby="org-hierarchy-heading"
        >
          <div className="org-section-heading">
            <h2 id="org-hierarchy-heading">Reporting hierarchy</h2>
            <button
              className="org-print-button"
              type="button"
              onClick={() => window.print()}
            >
              <Printer size={18} aria-hidden="true" /> Print chart
            </button>
          </div>
          <OrganizationChart root={organization} label="Directorates" />
          <p className="org-source">
            Source: National Library of Pakistan organogram.
          </p>
        </section>

        <PostDistribution posts={listedPosts} />
      </div>
    </div>
  )
}
