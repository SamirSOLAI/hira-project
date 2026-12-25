import mongoose from "mongoose";

export async function connectDB() {
  const username = process.env.MONGODB_Username;
  const password = process.env.MONGODB_Password;

  if (!username || !password) {
    throw new Error(
      "Missing MONGODB_Username or MONGODB_Password in server/.env",
    );
  }

  await mongoose.connect("mongodb+srv://cluster0.t2uemeh.mongodb.net/", {
    user: username,
    pass: password,
    dbName: "hira",
  });
}
