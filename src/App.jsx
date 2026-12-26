import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import ScrollExperience from './ScrollExperience'
import './App.css'

const DiscoverPage = lazy(() => import('./DiscoverPage'))

function App() {
  return (
    <Routes>
      <Route path="/" element={<ScrollExperience />} />
      <Route
        path="/discover"
        element={
          <Suspense fallback={<div className="discover-loading">Loading iPhone 18 Pro</div>}>
            <DiscoverPage />
          </Suspense>
        }
      />
    </Routes>
  )
}

export default App
