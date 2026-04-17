import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CurrencyProvider } from './context/CurrencyContext';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Rooms from './pages/Rooms';
import Restaurant from './pages/Restaurant';
import Booking from './pages/Booking';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Planner from './pages/Planner';
import Explore from './pages/Explore';
import Flights from './pages/Flights';
import Dining from './pages/Dining';
import Checklist from './pages/Checklist';
import Hotels from './pages/Hotels';
import Payment from './pages/Payment';
import BookingDetails from './pages/BookingDetails';

export default function App() {
  return (
    <AuthProvider>
      <CurrencyProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="login" element={<Login />} />
              
              {/* Protected Routes */}
              <Route path="rooms" element={
                <ProtectedRoute>
                  <Rooms />
                </ProtectedRoute>
              } />
              <Route path="restaurant" element={
                <ProtectedRoute>
                  <Restaurant />
                </ProtectedRoute>
              } />
              <Route path="booking" element={
                <ProtectedRoute>
                  <Booking />
                </ProtectedRoute>
              } />
              <Route path="dashboard" element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } />
              <Route path="payment" element={
                <ProtectedRoute>
                  <Payment />
                </ProtectedRoute>
              } />
              <Route path="booking-details" element={
                <ProtectedRoute>
                  <BookingDetails />
                </ProtectedRoute>
              } />

              {/* Vacation Planner Routes */}
              <Route path="planner" element={<ProtectedRoute><Planner /></ProtectedRoute>} />
              <Route path="explore" element={<ProtectedRoute><Explore /></ProtectedRoute>} />
              <Route path="flights" element={<ProtectedRoute><Flights /></ProtectedRoute>} />
              <Route path="dining" element={<ProtectedRoute><Dining /></ProtectedRoute>} />
              <Route path="checklist" element={<ProtectedRoute><Checklist /></ProtectedRoute>} />
              <Route path="hotels" element={<ProtectedRoute><Hotels /></ProtectedRoute>} />
            </Route>
          </Routes>
        </Router>
      </CurrencyProvider>
    </AuthProvider>
  );
}
