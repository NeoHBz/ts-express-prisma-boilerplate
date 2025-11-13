import { Request, Response } from "express";
import catchAsync from "../utils/catchAsync";
import httpStatus from "http-status";
import authService from "../services/auth.service";

export const login = catchAsync(async (request: Request, response: Response) => {
  const { email, password } = request.body;
  
  const user = await authService.loginUserWithEmailAndPassword({ email, password });
  
  // Remove password from response
  const { password: _, ...userWithoutPassword } = user;
  
  response.status(httpStatus.OK).send({
    user: userWithoutPassword,
    message: "Login successful",
  });
});

export const register = catchAsync(async (request: Request, response: Response) => {
  const { email, password } = request.body;
  
  const user = await authService.createUser(email, password);
  
  // Remove password from response
  const { password: _, ...userWithoutPassword } = user;
  
  response.status(httpStatus.CREATED).send({
    user: userWithoutPassword,
    message: "User registered successfully",
  });
});

export default {
  login,
  register,
};
