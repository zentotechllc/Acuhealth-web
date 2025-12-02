import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import DrMike from './pages/DrMike';
import Services from './pages/Services';
import NewPatients from './pages/NewPatients';
import Resources from './pages/Resources';
import Contact from './pages/Contact';
import AppointmentBooking from './pages/AppointmentBooking';
import { BookingProvider } from './context/BookingContext';

const App: React.FC = () => {
  return (
    <BookingProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="dr-mike" element={<DrMike />} />
            <Route path="services" element={<Services />} />
            <Route path="new-patients" element={<NewPatients />} />
            <Route path="resources" element={<Resources />} />
            <Route path="contact" element={<Contact />} />
            <Route path="appointment" element={<AppointmentBooking />} />
          </Route>
        </Routes>
      </HashRouter>
    </BookingProvider>
  );
};

export default App;