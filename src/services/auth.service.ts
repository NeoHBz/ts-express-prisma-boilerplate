import prisma from "../prisma_client";
import httpStatus from "http-status";
import ApiError from "../utils/ApiError";
import { ILoginRequest } from "../types";

/**
 * Login with username and password
 * @param {ILoginRequest} loginBody
 * @returns {Promise<User>}
 */
export const loginUserWithEmailAndPassword = async ({ email, password }: ILoginRequest) => {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new ApiError(httpStatus.UNAUTHORIZED, "Incorrect email or password");
  }

  // TODO: Add password hashing verification here
  // For now, this is a simple comparison
  if (user.password !== password) {
    throw new ApiError(httpStatus.UNAUTHORIZED, "Incorrect email or password");
  }

  return user;
};

/**
 * Get user by email
 * @param {string} email
 * @returns {Promise<User | null>}
 */
export const getUserByEmail = async (email: string) => {
  return prisma.user.findUnique({
    where: { email },
  });
};

/**
 * Get user by id
 * @param {string} id
 * @returns {Promise<User | null>}
 */
export const getUserById = async (id: string) => {
  return prisma.user.findUnique({
    where: { id },
  });
};

/**
 * Create a user
 * @param {string} email
 * @param {string} password
 * @returns {Promise<User>}
 */
export const createUser = async (email: string, password: string) => {
  const existingUser = await getUserByEmail(email);
  
  if (existingUser) {
    throw new ApiError(httpStatus.BAD_REQUEST, "Email already taken");
  }

  // TODO: Add password hashing here
  return prisma.user.create({
    data: {
      email,
      password, // Should be hashed
    },
  });
};

export default {
  loginUserWithEmailAndPassword,
  getUserByEmail,
  getUserById,
  createUser,
};
