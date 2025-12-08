import basketService from "../services/basket.service";
import { Request, Response } from "express";
import { successfulResponse, errorResponse } from "../../../utils/server.reponse";

class BasketController {
    async addItemToBasket(req: Request, res: Response): Promise<void> {
        try {
            const newItem = await basketService.addItemToBasket(req.body);
            successfulResponse(res, newItem, 201);
        } catch (error) {
            errorResponse(res);
            console.error(error);
        }
    }

    async getUserBasket(req: Request, res: Response): Promise<void> {
        try {
            const userID = parseInt(req.params.userID!, 10);
            const basketItems = await basketService.getUserBasket(userID);
            successfulResponse(res, basketItems, 200);
        } catch (error) {
            errorResponse(res);
        }
    }

    async updateItemQuantity(req: Request, res: Response): Promise<void> {
        try {
            const basketID = parseInt(req.params.basketID!, 10);
            const { quantity } = req.body;
            const updatedBasket = await basketService.updateItemQuantity(basketID, quantity);
            successfulResponse(res, updatedBasket, 200);
        } catch (error) {
            errorResponse(res);
        }
    }
}
export default new BasketController();