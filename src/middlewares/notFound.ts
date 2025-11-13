import { Request, Response, NextFunction } from "express";
import httpStatus from "http-status";
import ApiError from "../utils/ApiError";

/**
 * Not found error middleware
 */
export const notFound = (req: Request, res: Response, next: NextFunction) => {
  const error = new ApiError(httpStatus.NOT_FOUND, "Route not found");
  next(error);
};

export default notFound;
