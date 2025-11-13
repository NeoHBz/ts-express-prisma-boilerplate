import express from "express";
import helmet from "helmet";
import compression from "compression";
import xss from "./middlewares/xss";
import cors from "cors";
import httpStatus from "http-status";
import routes from "./routes";
import { errorConverter, errorHandler } from "./middlewares/error";
import ApiError from "./utils/ApiError";

const app = express();

// set security HTTP headers
app.use(helmet());

// parse json request body
app.use(express.json());

// parse urlencoded request body
app.use(express.urlencoded({ extended: true }));

// sanitize request data
app.use(xss());

// gzip compression
app.use(compression());

// enable cors - handles preflight requests automatically
app.use(cors({
  origin: "*", // Configure this properly in production
  credentials: true,
  optionsSuccessStatus: 200,
}));

// v1 api routes
app.use("/v1", routes);

// send back a 404 error for any unknown api request
app.use((req, res, next) => {
  next(new ApiError(httpStatus.NOT_FOUND, "Not found"));
});

// convert error to ApiError, if needed
app.use(errorConverter);

// handle error
app.use(errorHandler);

export default app;
