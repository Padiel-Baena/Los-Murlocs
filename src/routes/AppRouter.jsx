import { Routes, Route} from 'react-router';
import Home from '../pages/Home/Home';
import Profile from '../pages/Profile/Profile';
import Reservations from '../pages/Reservations/Reservations';
import MainLayout from '../layout/MainLayout';

function AppRouter() {
    return(
        <Routes>
            <Route path="/" element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/reservations" element={<Reservations />} />
            </Route>
        </Routes>
    )
}

export default AppRouter;