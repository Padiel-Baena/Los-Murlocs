
import Header from "../components/navigation/header";
import Footer from "../components/footer";
import { Outlet } from "react-router";

function MainLayout() {
    return (
        <>
            <Header />
            <main>
                <Outlet />
            </main>
            <Footer />
        </>
    );
}

export default MainLayout;
