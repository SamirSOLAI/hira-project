import mongoose from "mongoose";
import bcrypt from "bcrypt";
import validator from "validator";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      validate: [validator.isEmail, "Invalid email format"],
    },
    password: {
      type: String,
      required: true,
      minlength: [8, "Password must be at least 8 characters"],
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  { timestamps: true }, // adds createdAt and updatedAt
);

userSchema.pre("save", async function () {
  // if we dont a password modification check, the middlewear wil run anytime which may lead to hashing a password that is already hashed
  if (this.isModified("password")) {
    const HashedPassword = await bcrypt.hash(this.password, 12);
    this.password = HashedPassword;
  }
});

type User = mongoose.InferSchemaType<typeof userSchema>;

export const User = mongoose.model("User", userSchema);
