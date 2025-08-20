import { AppDataSource } from '../configs/data-source';
import { UserEntity } from '../entities/userEntity';

export const getAllUsers = async (): Promise<UserEntity[]> => {
  const userRepo = AppDataSource.getRepository(UserEntity);
  return await userRepo.find();
};
