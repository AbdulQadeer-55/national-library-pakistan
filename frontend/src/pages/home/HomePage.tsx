import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Library,
  Users,
} from 'lucide-react'

const audiences = [
  {
    title: 'Researchers',
    description: 'Discover books, manuscripts and research resources.',
    path: '/collections',
    icon: GraduationCap,
  },
  {
    title: 'Publishers',
    description: 'Explore ISBN services and legal deposit requirements.',
    path: '/isbn',
    icon: BookOpen,
  },
  {
    title: 'Members',
    description: 'Access membership and library services.',
    path: '/membership',
    icon: Users,
  },
  {
    title: 'Visitors',
    description: 'Explore our facilities and plan your visit.',
    path: '/infrastructure',
    icon: Library,
  },
]

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-secondary py-24 md:py-36">

        <div
          aria-hidden="true"
          className="absolute right-0 top-0 h-full w-1/4 bg-surface"
          style={{
            clipPath: 'polygon(65% 0, 100% 0, 100% 100%, 0 100%)',
          }}
        />

        <div className="site-container relative text-center">

          <p className="text-xl mb-5">
            The National Library of Pakistan
          </p>

          <h1 className="text-5xl md:text-7xl mb-8">
            Welcome to the NLP
          </h1>

          <Link to="/about" className="primary-button">
            About us
            <ArrowRight size={20} />
          </Link>

        </div>
      </section>

      <section className="site-container py-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {audiences.map((item) => (
            <Link
              to={item.path}
              key={item.title}
              className="bg-primary hover:bg-primary-dark text-white p-8 flex flex-col min-h-64"
            >
              <item.icon size={32} className="mb-8" />

              <h2 className="text-3xl mb-4">
                {item.title}
              </h2>

              <p className="text-lg mb-8">
                {item.description}
              </p>

              <ArrowRight className="mt-auto" />
            </Link>
          ))}

        </div>
      </section>

      <section className="site-container pb-20">

        <h2 className="text-4xl md:text-5xl mb-6">
          Discover our collections
        </h2>

        <p className="text-xl max-w-3xl mb-8">
          Explore the literary, cultural and intellectual
          heritage of Pakistan through our national collections,
          publications and research resources.
        </p>

        <Link to="/collections" className="primary-button">
          Explore collections
          <ArrowRight size={20} />
        </Link>

      </section>
    </>
  )
}
