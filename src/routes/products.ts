import express, { Request, Response, NextFunction } from 'express';
import { body, param } from 'express-validator';
import { validateRequest } from '../middlewares/validateRequest';
import { requireAuth, requireAdmin } from '../middlewares/auth';
import { ProductController } from '../controllers/ProductController';

const router = express.Router();

// Initialize Product Controller
const productController = new ProductController();

// Retrieve a list of SaaS solutions
router.get('/api/saas',
    requireAuth,
    productController.getAllSaaS
);

// Retrieve details of a specific SaaS solution
router.get('/api/saas/:id',
    requireAuth,
    param('id').isInt().withMessage('SaaS ID must be an integer'),
    validateRequest,
    productController.getSaaSById
);

// Add a new SaaS solution (Admin only)
router.post('/api/saas',
    requireAuth,
    requireAdmin,
    body('name').isString().notEmpty().withMessage('Name is required'),
    body('description').isString().optional(),
    body('category').isString().optional(),
    body('enterprise').isBoolean().withMessage('Enterprise must be a boolean'),
    body('smb').isBoolean().withMessage('SMB must be a boolean'),
    validateRequest,
    productController.createSaaS
);

// Update a SaaS solution (Admin only)
router.put('/api/saas/:id',
    requireAuth,
    requireAdmin,
    param('id').isInt().withMessage('SaaS ID must be an integer'),
    body('name').isString().optional(),
    body('description').isString().optional(),
    body('category').isString().optional(),
    body('enterprise').isBoolean().optional(),
    body('smb').isBoolean().optional(),
    validateRequest,
    productController.updateSaaS
);

// Delete a SaaS solution (Admin only)
router.delete('/api/saas/:id',
    requireAuth,
    requireAdmin,
    param('id').isInt().withMessage('SaaS ID must be an integer'),
    validateRequest,
    productController.deleteSaaS
);

// Error Handling Middleware
router.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    res.status(500).send({ error: 'Something went wrong!' });
});

export { router as productRouter };