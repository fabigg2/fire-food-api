import { Response } from "express";


export const  successfulResponse = (res:Response, data: any, code = 200, message = 'Request successful') => {
    return res.status(code).json({
        status: 'success',
        message,
        data
    });
}

export const errorResponse = (res:Response, error={}, code = 500, message = 'Internal server error contact your system administrator') => {
    return res.status(code).json({
        status: 'error',
        message,
        error
    });
}