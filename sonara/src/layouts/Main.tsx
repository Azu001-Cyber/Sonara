import HeaderNav from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { Outlet } from "react-router";

const MainLayout = () => {
    return(
        <>
            <HeaderNav/>
            <main>
                <Outlet/>
            </main>
            <Footer/>
        </>
    )
}

export default MainLayout;