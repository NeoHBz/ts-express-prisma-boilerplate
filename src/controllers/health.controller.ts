import { type Request, type Response } from "express";
import catchAsync from "../utils/catchAsync"

const status = catchAsync(async (_request: Request, response: Response) => {
  const uptime = process.uptime();
  response.status(200).send({
    status: "OK",
    uptime: `${Math.floor(uptime)} seconds`,
    timestamp: new Date().toISOString(),
  });
});

export default {
  status,
}