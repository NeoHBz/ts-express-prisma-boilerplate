import { Response } from "express";

/**
 * Success response
 * @param {Response} res - Express response object
 * @param {number} statusCode - HTTP status code
 * @param {object} data - Response data
 * @param {string} message - Success message
 */
const successResponse = (
  res: Response,
  statusCode: number,
  data?: any,
  message?: string
) => {
  const response: any = {
    success: true,
  };

  if (message) {
    response.message = message;
  }

  if (data) {
    response.data = data;
  }

  res.status(statusCode).json(response);
};

export default successResponse;
