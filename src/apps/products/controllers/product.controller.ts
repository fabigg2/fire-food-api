import { Request, Response } from "express";
import productService from "../services/product.service";
import { errorResponse, successfulResponse } from "../../../utils/server.reponse";

class ProductController {
    async getAllProducts(req: Request, res: Response) {
        const index = parseInt(req.query.index as string) || 0;
        const size = parseInt(req.query.size as string) || 10;
        try {
            const products = await productService.getAllProducts(index, size);
            successfulResponse(res, products);
        } catch (error) {
            errorResponse(res);
        }
    }

    async getProductById(req: Request, res: Response) {
        try {
            const productID = parseInt(req.params.id!, 10); 
            const product = await productService.getProductById(productID);
            successfulResponse(res, product);
        } catch (error) {
            errorResponse(res);
        }
    }

    async createProduct(req: Request, res: Response) {
        try {
            const data = req.body;
            const newProduct = await productService.createProduct(data);
            successfulResponse(res, newProduct, 201);
        } catch (error) {
            errorResponse(res);
            console.log(error);
            
        }
    }

    async updateProduct(req: Request, res: Response) {
        try {
            const productID = parseInt(req.params.id!, 10);
            const data = req.body;
            const updatedProduct = await productService.updateProduct(productID, data);
            successfulResponse(res, updatedProduct);
        } catch (error) {
            errorResponse(res);
        }
    }

}

export default new ProductController();