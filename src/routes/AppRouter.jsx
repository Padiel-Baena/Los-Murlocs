import { Routes, Route } from 'react-router';

import Home from '../pages/Home/Home';
import Profile from '../pages/Profile/Profile';
import Reservations from '../pages/Reservations/Reservations';
import Login from '../pages/Login/login';
import Register from '../pages/Register/Register';

import MainLayout from '../layout/MainLayout';

function AppRouter() {
    return (
        <Routes>
            {/* Páginas de acceso */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Web pública */}
            <Route path="/" element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path="profile" element={<Profile />} />
                <Route path="reservations" element={<Reservations />} />
            </Route>
        </Routes>
    );
}

export default AppRouter;