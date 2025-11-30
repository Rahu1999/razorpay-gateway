import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    ManyToOne,
    JoinColumn,
} from "typeorm";
import { Order } from "./Order";

@Entity("payments")
export class Payment {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    razorpay_payment_id!: string;

    @Column()
    razorpay_signature!: string;

    @CreateDateColumn()
    created_at!: Date;

    @ManyToOne(() => Order, (order) => order.payments, { onDelete: "CASCADE" })
    @JoinColumn({ name: "order_id" })
    order!: Order;
}
