import { useSelector , useDispatch} from "react-redux";
import { Outlet, NavLink } from "react-router";
import Cart from "../components/Cart";
import { resetCart } from "../store/slices/features/cart/cartSlice";

export default function MainLayout() {
    const dispatch = useDispatch() ;
    
  return (
    <>
      <nav style={{ display: "flex", gap: "10px" }}>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/product">Contact</NavLink>
        <Cart/>
        <button onClick={()=> dispatch(resetCart())}>clear</button>
      </nav>

      <hr />

      <Outlet />
    </>
  );
}