import { Request, Response } from 'express';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import dotenv from 'dotenv';
import { AppDataSource } from '../config/data-source';
import { Order } from '../entities/Order';
import { Payment } from '../entities/Payment';
import { User } from '../entities/User';

dotenv.config();

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || '',
    key_secret: process.env.RAZORPAY_KEY_SECRET || '',
});

const orderRepository = AppDataSource.getRepository(Order);
const paymentRepository = AppDataSource.getRepository(Payment);
const userRepository = AppDataSource.getRepository(User);

export const createOrder = async (req: Request, res: Response) => {
    try {
        const { amount, currency = 'INR', userId } = req.body;

        if (!amount) {
            return res.status(400).json({ message: 'Amount is required' });
        }

        const options = {
            amount: Math.round(amount * 100), // Amount in smallest currency unit (paise)
            currency,
            receipt: `receipt_${Date.now()}`,
        };

        // Create order in Razorpay
        const razorpayOrder = await razorpay.orders.create(options);

        if (!razorpayOrder) {
            console.error('Razorpay order creation failed');
            return res.status(500).json({ message: 'Failed to create Razorpay order' });
        }

        // Find user if userId is provided
        let user = null;
        if (userId) {
            user = await userRepository.findOneBy({ id: userId });
        }

        // Insert into DB
        const newOrder = orderRepository.create({
            user: user,
            amount: amount,
            currency: currency,
            razorpay_order_id: razorpayOrder.id,
            status: 'created',
        });

        const savedOrder = await orderRepository.save(newOrder);

        console.log(`Order created: ${razorpayOrder.id}, DB ID: ${savedOrder.id}`);

        res.json({ ...razorpayOrder, dbOrderId: savedOrder.id });
    } catch (error: any) {
        console.error('Error creating order:', error);
        res.status(500).json({ message: 'Internal Server Error', error: error.message });
    }
};

export const verifyPayment = async (req: Request, res: Response) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
            return res.status(400).json({ message: 'Missing required payment details' });
        }

        const body = razorpay_order_id + '|' + razorpay_payment_id;

        const expectedSignature = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || '')
            .update(body.toString())
            .digest('hex');

        if (expectedSignature === razorpay_signature) {
            // Payment successful
            console.log(`Payment verified for Order: ${razorpay_order_id}, Payment ID: ${razorpay_payment_id}`);

            // Update Order Status
            const order = await orderRepository.findOneBy({ razorpay_order_id });

            if (!order) {
                console.error(`Order not found in DB: ${razorpay_order_id}`);
                return res.status(404).json({ message: 'Order not found' });
            }

            order.status = 'paid';
            await orderRepository.save(order);

            // Insert into payments table
            const newPayment = paymentRepository.create({
                order: order,
                razorpay_payment_id,
                razorpay_signature,
            });

            await paymentRepository.save(newPayment);

            res.json({ message: 'Payment verified successfully', success: true });
        } else {
            console.error(`Invalid signature for Order: ${razorpay_order_id}`);
            res.status(400).json({ message: 'Invalid signature', success: false });
        }
    } catch (error: any) {
        console.error('Error verifying payment:', error);
        res.status(500).json({ message: 'Internal Server Error', error: error.message });
    }
};
