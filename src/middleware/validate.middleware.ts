import { z } from 'zod';
import { Request, Response, NextFunction } from 'express';

export const validate = (

    schema: z.ZodObject<any>,
    source: 'body' | 'query' | 'params' = 'body'

) => ( req: Request, res: Response, next: NextFunction) : void => {

        const data =
        source === 'body' ? req.body :
        source === 'query' ? req.query :
        req.params;

        console.log('VALIDATION DATA:', data);
        const validation = schema.safeParse(data);

        if (!validation.success) {
            res.status(400).json({
                message: 'Validation failed',
                errors: validation.error.issues
            });
            return;
        }

        if (source == 'body'){
            req.body = validation.data;
        }

        next();
};
