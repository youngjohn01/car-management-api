import { Router } from "express";

import {
    CreateAccount,
    Login
} from "../controllers/user.controller";

const router = Router();

router.post("/register", CreateAccount);

router.post("/login", Login);

export default router;