import type { ReactNode } from 'react'
import Navbar from './Navbar'

type PageLayoutProps = {
    activePage: string
    onPageChange: (page: string) => void
    children: ReactNode
}

export default function PageLayout({
    activePage,
    onPageChange,
    children,
    }: PageLayoutProps) {
    return (
        <div className="min-h-screen">
        <Navbar
            activePage={activePage}
            onPageChange={onPageChange}
        />

        <main>
            {children}
        </main>
        </div>
    )
}