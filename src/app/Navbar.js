export default function Navbar() {
    return (
    <nav className="navbar">
        <div className="container-fluid">
            <a className="navbar-brand" href="#">Sazón Comunitario</a>
            <div className="d-flex gap-3">
                <a className="nav-link" href="#">Home</a>
                <a className="nav-link" href="#">About</a>
                <a className="nav-link" href="#">Contact</a>
            </div>
        </div>
    </nav>
    );
}