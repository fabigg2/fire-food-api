import ProductModel, { ProductCreationAttributes } from "../models/product.model";

class ProductService {

    // Get all products using pagination    }
    async getAllProducts(index: number = 0, size: number = 10) {
        const offset = index * size;

        return Promise.all([
            ProductModel.count(),
            ProductModel.findAll({ offset, limit: size })
        ]);
    }

    async getProductById(productID: number) {
        return await ProductModel.findByPk(productID);
    }

    async createProduct(data: ProductCreationAttributes) {
        return await ProductModel.create(data);
    }

    async updateProduct(productID: number, data: Partial<ProductCreationAttributes>) {
        const product = await ProductModel.findByPk(productID);
        if (product) {
            return await product.update(data);
        }
        return null;
    }
}

export default new ProductService();