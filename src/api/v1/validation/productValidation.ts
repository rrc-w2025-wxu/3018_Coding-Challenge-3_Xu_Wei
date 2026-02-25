import Joi, { ObjectSchema } from "joi";

// Post operation schemas organized by request part
export const productSchemas = {
    // POST /posts - Create new product
    create: {
        body: Joi.object({
            name: Joi.string().min(2).max(80).required(),

            sku: Joi.string().pattern(/^[A-Z]{3}\d{4}$/).required(),

            quantity: Joi.number().integer().min(0).required(),

            price: Joi.number().positive().precision(2).required(),

            category: Joi.string()
                .valid("electronics", "clothing", "food", "tools", "other")
                .required(),
        }),
    },

    // PUT /posts/:id - Update product
    update: {
        body: Joi.object({
            name: Joi.string().min(2).max(80).optional(),
            quantity: Joi.number().integer().min(0).optional(),
            price: Joi.number().positive().precision(2).optional(),
            category: Joi.string()
                .valid("electronics", "clothing", "food", "tools", "other")
                .optional(),
        }),
        params: Joi.object({
            id: Joi.string().required(),
        }),
    }, 
    
    // GET /posts/:id - Get single product
    getId: {
        params: Joi.object({
        id: Joi.string().required(),
        }),
    },


    // DELETE /posts/:id - Delete product
    delete: {
        params: Joi.object({
        id: Joi.string().required(),
        }),
    },

    // GET /posts - List all the products
    list: {
        query: Joi.object().optional(),
    },
};
