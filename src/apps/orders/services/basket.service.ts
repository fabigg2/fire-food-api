import Basket, { BasketCreationAttributes } from "../models/basket.model";

class BasketService {
    async addItemToBasket(data:BasketCreationAttributes): Promise<Basket> {
        const newItem = await Basket.create(data);
        return newItem;
    }

    async getUserBasket(userID: number): Promise<Basket[]> {
        const basketItems = await Basket.findAll({ where: { userID } });
        return basketItems;
    }

    // midify item quantity
    async updateItemQuantity(basketID: number, quantity: number): Promise<Basket[]> {
        await Basket.update(
            { quantity },
            { where: { basketID } }
        );
        return await this.getUserBasket(basketID);       
    }
}
export default new BasketService();