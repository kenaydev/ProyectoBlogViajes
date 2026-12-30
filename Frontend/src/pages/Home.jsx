import { Outlet } from "react-router-dom";
import Sidebar from "../components/SideBar";
import "../styles/home.css";

function Home({ theme }) {
    return (
        <div className="home-container">
            <section className="sidebar-container">
                <Sidebar theme={theme} />
            </section>
            <main className="main-container">
                <Outlet />
            </main>
        </div>
    );
}

export default Home;
