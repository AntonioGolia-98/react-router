import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";

export default function DefaultLayout() {
    return (
        <>
            <header className="container">
                <NavBar />
            </header>

            <main className="container">
                <Outlet />
            </main>
        </>
    )
}