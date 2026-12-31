import "dotenv/config";
import { connectDB } from "../config/db.js";
import express from "express";
import { searchController } from "../Controllers/searchController.js";
import { signup } from "../Controllers/authController.js";
import { validate } from "../middleware/validate.js";
import { signupSchema } from "../validators/authValidator.js";

//init the app
const app = express();
app.use(express.json());

//establish connection with the db
await connectDB();
console.log("MongoDB connected successfully");

// routers
const router = express.Router();
app.use(router);
router.get("/api/v1/test", (req, res) => {
  res.status(200).json({
    message:
      "hello how u doing! yes the front end and the back just communicated!",
  });
  console.log("hello bitches");
});

router.post("/api/search", searchController);
router.post("/api/auth/signup", validate(signupSchema), signup);
//lisening
app.listen(3001, () => {
  console.log("hello from the server yes");
});
