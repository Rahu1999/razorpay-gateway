import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    ManyToOne,
    OneToMany,
    JoinColumn,
} from "typeorm";
import { User } from "./User";
import { Payment } from "./Payment";

@Entity("orders")
export class Order {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "decimal", precision: 10, scale: 2 })
    amount!: number;

    @Column({ default: "INR" })
    currency!: string;

    @Column()
    razorpay_order_id!: string;

    @Column({
        type: "enum",
        enum: ["created", "paid", "failed"],
        default: "created",
    })
    status!: string;

    @CreateDateColumn()
    created_at!: Date;

    @ManyToOne(() => User, (user) => user.orders, { onDelete: "SET NULL" })
    @JoinColumn({ name: "user_id" })
    user!: User | null;

    @OneToMany(() => Payment, (payment) => payment.order)
    payments!: Payment[];
}
