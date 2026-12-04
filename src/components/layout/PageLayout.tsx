
import type { ReactNode } from 'react'
import Navbar from './Navbar'

type PageLayoutProps = {
    children: ReactNode
    activePage: string
    onPageChange: (page: string) => void
}

export default function PageLayout({
    children,
    activePage,
    onPageChange,
}: PageLayoutProps) {
    return (
        <>
            <Navbar
                activePage={activePage}
                onPageChange={onPageChange}
            />

            <main>
                {children}
            </main>
        </>
    )
}