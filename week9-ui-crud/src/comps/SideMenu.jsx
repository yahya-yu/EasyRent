
import { Link, NavLink as RouterLink } from "react-router-dom";
import { Button, Nav, NavItem, NavLink } from "reactstrap";
import { currentUser } from "../data/sampleData.jsx";

export default function SideMenu() {
    return (
        <div>
            <Link to="/" className="logo">EasyRent</Link>

            <Nav vertical pills className="mt-4">
                <NavItem>
                    <NavLink tag={RouterLink} to="/" end>Home</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink tag={RouterLink} to="/browse">Browse</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink tag={RouterLink} to="/nearby">Nearby</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink tag={RouterLink} to="/items/new">Add Item</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink tag={RouterLink} to="/my-listings">My Listings</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink tag={RouterLink} to="/requests">Rental Requests</NavLink>
                </NavItem>
                <NavItem>
                    <NavLink tag={RouterLink} to="/about">About</NavLink>
                </NavItem>
            </Nav>

            <div className="mt-5">
                <p className="fw-bold">Hi, {currentUser}</p>
                <Button tag={Link} to="/login" color="primary" outline size="sm">
                    Login
                </Button>
            </div>
        </div>
    );
}
