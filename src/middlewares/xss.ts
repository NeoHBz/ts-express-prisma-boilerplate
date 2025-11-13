import type { NextFunction, Request, Response } from "express";
import { inHTMLData } from "xss-filters";

/**
 * Clean for xss.
 * @param {string/object} data - The value to sanitize
 * @return {string/object} The sanitized value
 */
export const clean = <T>(data: T | string = ""): T => {
  let isObject = false;
  if (typeof data === "object") {
    data = JSON.stringify(data);
    isObject = true;
  }

  data = inHTMLData(data as string).trim();
  if (isObject) data = JSON.parse(data);

  return data as T;
};

const middleware = () => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (req.body) {
      const cleanedBody = clean(req.body);
      Object.keys(cleanedBody).forEach((key) => {
        req.body[key] = cleanedBody[key];
      });
    }
    if (req.query) {
      const cleanedQuery = clean(req.query);
      Object.keys(cleanedQuery).forEach((key) => {
        req.query[key] = cleanedQuery[key];
      });
    }
    if (req.params) {
      const cleanedParams = clean(req.params);
      Object.keys(cleanedParams).forEach((key) => {
        req.params[key] = cleanedParams[key];
      });
    }
    next();
  };
};

export default middleware;
