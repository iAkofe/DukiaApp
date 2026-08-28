import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Listings from './pages/Listings'
import ListingDetails from './pages/ListingDetails'
import UserTypeSelect from './pages/UserTypeSelect'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Favorites from './pages/Favorites'
import LandlordDashboard from './pages/Dashboard'
import TenantDashboard from './pages/dashboard/TenantDashboard'
import ServiceDashboard from './pages/dashboard/ServiceDashboard'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'
import ErrorBoundary from './components/ErrorBoundary'

function App() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen">
        <Routes>
          <Route path="/select-type" element={<UserTypeSelect />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={
            <div className="min-h-screen flex flex-col">
              <Navbar />
              <div className="flex-1">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/listings" element={<Listings />} />
                  <Route path="/listings/:id" element={<ListingDetails />} />
                  <Route
                    path="/favorites"
                    element={
                      <ProtectedRoute>
                        <Favorites />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/dashboard/tenant"
                    element={
                      <ProtectedRoute allow={['tenant']}>
                        <TenantDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/dashboard/landlord"
                    element={
                      <ProtectedRoute allow={['landlord']}>
                        <LandlordDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/dashboard/service"
                    element={
                      <ProtectedRoute allow={['service']}>
                        <ServiceDashboard />
                      </ProtectedRoute>
                    }
                  />
                </Routes>
              </div>
              <Footer />
            </div>
          } />
        </Routes>
      </div>
    </ErrorBoundary>
  )
}

export default App
