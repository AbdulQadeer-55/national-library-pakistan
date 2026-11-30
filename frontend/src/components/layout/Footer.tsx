import { Link } from 'react-router-dom'
import { siteConfig } from '@/config/site'

export default function Footer() {
  return (
    <footer className="bg-dark text-white">

      <div className="site-container py-16">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          <div>
            <h2 className="text-3xl mb-5">
              National Library of Pakistan
            </h2>

            <p>{siteConfig.division}</p>
            <p>{siteConfig.government}</p>
            <p className="mt-4">Islamabad, Pakistan</p>
          </div>

          <div>
            <h3 className="text-xl mb-5">Explore</h3>

            <div className="flex flex-col gap-3">
              <Link to="/catalogue">Online Catalogue</Link>
              <Link to="/collections">Collections</Link>
              <Link to="/bibliography">National Bibliography</Link>
              <Link to="/events">News & Events</Link>
            </div>
          </div>

          <div>
            <h3 className="text-xl mb-5">Information</h3>

            <div className="flex flex-col gap-3">
              <Link to="/about">About NLP</Link>
              <Link to="/membership">Membership</Link>
              <Link to="/isbn">ISBN Agency</Link>
              <Link to="/contact">Contact Us</Link>
            </div>
          </div>

        </div>

        <div className="border-t border-white/20 mt-12 pt-8 text-sm">

          <p>
            © {new Date().getFullYear()} National Library of Pakistan.
            All rights reserved.
          </p>

          <p className="mt-3 text-gray-300">
            Designed & Developed by {siteConfig.developer.name}
            {' | '}
            {siteConfig.developer.section}
          </p>

        </div>
      </div>
    </footer>
  )
}
