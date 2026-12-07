
import { useState } from 'react'

import PageLayout from '../components/layout/PageLayout'
import Home from '../pages/Home'
import About from '../pages/About'
import Projects from '../pages/Projects'
import Travels from '../pages/Travels'
import Contact from '../pages/Contact'

export default function App() {
    const [activePage, setActivePage] = useState('home')

    function renderPage() {
        switch (activePage) {
            case 'home':
                return <Home onPageChange={setActivePage} />

            case 'about':
                return <About />

            case 'projects':
                return <Projects />

            case 'travels':
                return <Travels />

            case 'contact':
                return <Contact />

            default:
                return <Home onPageChange={setActivePage} />
        }
    }

    return (
        <PageLayout
            activePage={activePage}
            onPageChange={setActivePage}
        >
            {renderPage()}
        </PageLayout>
    )
}