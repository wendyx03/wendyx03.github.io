
type NavbarProps = {
  activePage: string
  onPageChange: (page: string) => void
}

const navItems = [
  { label: 'About', page: 'home' },
  { label: 'Projects', page: 'projects' },
  { label: 'My Travels', page: 'travels' },
  { label: 'Resume', page: 'resume' },
  { label: 'Contact', page: 'contact' },
]

export default function Navbar({
  activePage,
  onPageChange,
}: NavbarProps) {
  return (
    <header className="
      fixed inset-x-0 top-0 z-50
      flex justify-center px-4 pt-5
      pointer-events-none
    ">
      <nav className="
        pointer-events-auto
        rounded-full border border-sand
        bg-ivory/90 p-2
        shadow-lg shadow-navy/5
        backdrop-blur-xl
        font-sans
        max-w-full
      ">
        <ul className="
          flex flex-wrap items-center justify-center
          gap-1 sm:gap-2
        ">
          {navItems.map(item => (
            <li key={item.page}>
              {item.page === 'resume' ? (
                <a
                  href="https://www.youtube.com/watch?v=xvFZjo5PgG0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    block rounded-full
                    px-3 py-2.5 sm:px-5
                    text-xs sm:text-sm
                    font-medium text-navy/75
                    transition-colors duration-200
                    hover:bg-soft-peach hover:text-navy
                  "
                >
                  {item.label}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onPageChange(item.page)}
                  aria-current={
                    activePage === item.page
                      ? 'page'
                      : undefined
                  }
                  className={`
                    cursor-pointer rounded-full
                    px-3 py-2.5 sm:px-5
                    text-xs sm:text-sm font-medium
                    transition-all duration-300
                    ${
                      activePage === item.page
                        ? 'bg-navy text-cream shadow-sm'
                        : 'text-navy/75 hover:bg-soft-peach hover:text-navy'
                    }
                  `}
                >
                  {item.label}
                </button>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
