import { Request, Response, NextFunction } from "express";
import { ObjectSchema } from "joi";
import { HTTP_STATUS } from "../../../constants/httpConstants";

interface RequestSchemas {
  body?: ObjectSchema;
  params?: ObjectSchema;
  query?: ObjectSchema;
}

interface ValidationOptions {
  stripBody?: boolean;
  stripParams?: boolean;
  stripQuery?: boolean;
}

export const validateRequest = (
  schemas: RequestSchemas,
  options: ValidationOptions = {}
) => {
  const defaultOptions = {
    stripBody: true,
    stripParams: false,
    stripQuery: true,
    ...options,
  };

  return (req: Request, res: Response, next: NextFunction) => {
    const errors: string[] = [];

    const validatePart = (
      schema: ObjectSchema,
      data: any,
      partName: string,
      strip: boolean
    ) => {
      const { error, value } = schema.validate(data, {
        abortEarly: false,
        stripUnknown: strip,
      });

      if (error) {
        errors.push(...error.details.map(d => `${partName}: ${d.message}`));
      } else if (strip) {
        return value;
      }

      return data;
    };

    if (schemas.body) req.body = validatePart(schemas.body, req.body, "Body", defaultOptions.stripBody);
    if (schemas.params) req.params = validatePart(schemas.params, req.params, "Params", defaultOptions.stripParams);
    if (schemas.query) req.query = validatePart(schemas.query, req.query, "Query", defaultOptions.stripQuery);

    if (errors.length > 0) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({
        error: errors.join(", "),
      });
    }

    next();
  };
};