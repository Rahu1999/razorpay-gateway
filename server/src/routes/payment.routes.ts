import { Router } from 'express';
import * as paymentController from '../controllers/payment.controller';

const router = Router();

router.post('/order', paymentController.createOrder);
router.post('/verify', paymentController.verifyPayment);

export default router;
