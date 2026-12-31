import { User } from "../models/User.js";
import type { Request, Response } from "express";
import type { SignupInput } from "../validators/authValidator.js";

export const signup = async (
  req: Request<{}, unknown, SignupInput>,
  res: Response,
) => {
  const { name, email, password } = req.body;

  await User.create({ name, email, password });

  res.status(201).json({
    status: "success",
  });
};
