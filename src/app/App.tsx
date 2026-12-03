import { useState } from 'react'

import PageLayout from '../components/layout/PageLayout'
import Home from '../pages/Home'
import Hobbies from '../pages/Hobbies'
import Travels from '../pages/Travels'
import Contact from '../pages/Contact'

export default function App() {
  const [activePage, setActivePage] = useState('home')

  function renderPage() {
    switch (activePage) {
      case 'home':
        return <Home />
      case 'hobbies':
        return <Hobbies />
      case 'travels':
        return <Travels />
      case 'contact':
        return <Contact />
      default:
        return <Home />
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