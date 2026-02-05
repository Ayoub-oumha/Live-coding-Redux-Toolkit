import { Outlet, NavLink } from "react-router";

export default function MainLayout() {

  

    
  return (
    <>
      <nav style={{ display: "flex", gap: "10px" }}>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/product">Product</NavLink>
        <NavLink to="/cart">Cart</NavLink>

      </nav>

      <hr />

      <Outlet />
    </>
  );
}