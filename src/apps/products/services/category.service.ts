import CategoryModel, { CategoryCreationAttributes } from "../models/category.model";

class CategoryService {
    async getAllCategories() {
        return await CategoryModel.findAll();
    }

    async getCategoryById(categoryID: number) {
        return await CategoryModel.findByPk(categoryID);
    }

    async createCategory(data: CategoryCreationAttributes) {
        return await CategoryModel.create(data);
    }

    async updateCategory(categoryID: number, data: Partial<CategoryCreationAttributes>) {
        const category = await CategoryModel.findByPk(categoryID);
        if (category) {
            return await category.update(data);
        }
        return null;
    }

}

export default new CategoryService();