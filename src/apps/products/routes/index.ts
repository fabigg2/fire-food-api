import categoryRouter from "./category.routes";
import productRouter from "./product.routes";

const productRouts = [
    {
        path: "/categories",
        router: categoryRouter
    },
    {
        path: "/products",
        router: productRouter
    }
]

export default productRouts;