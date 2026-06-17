import { Route, Routes } from "react-router-dom";
import HomePage from "../pages/HomePage";
import AboutPage from "../pages/AboutPage";
import ContactPage from "../pages/ContactPage";
import ProductsPage from "../pages/ProductsPage";
import SingleProduct from "../pages/SingleProduct";
import MainLayout from "../layouts/MainLayout";

export default function AppRouter() {
    return (
        <>
            <Routes>
                <Route path="/" element={<MainLayout />}>
                    <Route index element={<HomePage />} />
                    <Route path="about" element={<AboutPage />} />
                    <Route path="contact" element={<ContactPage />} />

                    <Route path="products" element={<ProductsPage />} />
                    <Route path="products/:productNumber" element={<SingleProduct />} />
                </Route>

                <Route path="*" element={<h2>Not found page</h2>} />
            </Routes>
        </>
    )
}
