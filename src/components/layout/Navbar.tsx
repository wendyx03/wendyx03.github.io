type NavbarProps = {
  activePage: string
  onPageChange: (page: string) => void
}

export default function Navbar({
    activePage,
    onPageChange,
}: NavbarProps) {
    return (
        <nav className="navBar">
        <ul className="navLinks">
            <li>
            <button
                aria-current={activePage === 'home' ? 'page' : undefined}
                onClick={() => onPageChange('home')}
            >
                About Me
            </button>
            </li>

            <li>
                <button
                    aria-current={activePage === 'projects' ? 'page' : undefined}
                    onClick={() => onPageChange('projects')}
                >
                    Projects
                </button>
            </li>

            <li>
            <button
                aria-current={activePage === 'travels' ? 'page' : undefined}
                onClick={() => onPageChange('travels')}
            >
                My Travels
            </button>
            </li>

            <li>
            <a
                href="https://www.youtube.com/watch?v=xvFZjo5PgG0"
                target="_blank"
                rel="noopener noreferrer"
            >
                Resume
            </a>
            </li>

            <li>
            <button
                aria-current={activePage === 'contact' ? 'page' : undefined}
                onClick={() => onPageChange('contact')}
            >
                Contacts
            </button>
            </li>
        </ul>
    </nav>
  )
}