import { NavLink } from "react-router-dom";

export default function NavBar() {
    return (
        <nav class="navbar navbar-expand-lg navbar-light bg-light">
            <a class="navbar-brand" href="#">Store</a>
            <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav">
                    <li class="nav-item active">
                        <NavLink to="/" id="nav-link" className="nav-link">Home</NavLink>
                    </li>
                    <li class="nav-item">
                        <NavLink to="/About" id="nav-link" className="nav-link">About Us</NavLink>
                    </li>
                    <li class="nav-item">
                        <NavLink to="/Prodotti" id="nav-link" className="nav-link">Prodotti</NavLink>
                    </li>
                </ul>
            </div>
        </nav>
    )
}