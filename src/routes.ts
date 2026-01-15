import ProductsPage from "./pages/products-page.tsx";
import ProductDetailPage from "./pages/product-detail-page.tsx";
import ProductLayout from "./layouts/product-layout.tsx";
import { redirect } from "react-router";

const routes = [
    {
        path: "/",
        Component: ProductLayout,
        children: [
            {
                index: true,
                loader: () => redirect("/products"),
            },
            {
                path: "/products",
                Component: ProductsPage,
            },
            {
                path: "/products/:id",
                Component: ProductDetailPage,
            },
        ],
    },
];

export default routes;