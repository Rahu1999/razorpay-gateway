import { AppDataSource } from '../config/data-source';
import { User } from '../entities/User';

const userRepository = AppDataSource.getRepository(User);

export const createUser = async (userData: Partial<User>): Promise<User> => {
    const user = userRepository.create(userData);
    return await userRepository.save(user);
};

export const getUserById = async (id: number): Promise<User | null> => {
    return await userRepository.findOneBy({ id });
};

export const updateUser = async (id: number, userData: Partial<User>): Promise<boolean> => {
    const result = await userRepository.update(id, userData);
    return (result.affected ?? 0) > 0;
};

export const deleteUser = async (id: number): Promise<boolean> => {
    const result = await userRepository.delete(id);
    return (result.affected ?? 0) > 0;
};

export const getAllUsers = async (): Promise<User[]> => {
    return await userRepository.find();
};
