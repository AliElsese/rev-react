import { Link } from "react-router-dom";

export default function Header() {
    return (
        <>
            <div className="flex items-center justify-center gap-6">
                <Link to="/">Home</Link>
                <Link to="about">About</Link>
                <Link to="contact">Contact</Link>
                <Link to="products">Products</Link>
            </div>
        </>
    )
}