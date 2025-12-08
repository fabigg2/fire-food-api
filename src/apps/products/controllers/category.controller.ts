import { errorResponse, successfulResponse } from "../../../utils/server.reponse";
import categoryService from "../services/category.service";
import { Request, Response } from "express";

class CategoryController {
    async getAllCategories(req: Request, res: Response) {
        try {
            const categories = await categoryService.getAllCategories();
            successfulResponse(res, categories);
        } catch (error) {
            errorResponse(res);
            console.log(error);
            
        }
    }

    async getCategoryById(req: Request, res: Response) {
        try {
            const categoryID = parseInt(req.params.id!, 10);
            const category = await categoryService.getCategoryById(categoryID);
            successfulResponse(res, category);
        } catch (error) {
            errorResponse(res);
        }
    }

    async createCategory(req: Request, res: Response) {
        try {
            const data = req.body;
            const newCategory = await categoryService.createCategory(data);
            successfulResponse(res, newCategory, 201);
        } catch (error) {
            errorResponse(res);
            console.log(error);
            
        }
    }

    async updateCategory(req: Request, res: Response) {
        try {
            const categoryID = parseInt(req.params.id!, 10);
            const data = req.body;
            const updatedCategory = await categoryService.updateCategory(categoryID, data);
            successfulResponse(res, updatedCategory);
        } catch (error) {
            errorResponse(res);
        }
    }
}

export default new CategoryController();