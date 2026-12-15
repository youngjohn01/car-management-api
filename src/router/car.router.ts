import { Router } from "express";

import {
    CreateCar,
    GetCars,
    GetCar,
    UpdateCar,
    DeleteCar
} from "../controllers/car.controller";

import { AuthMiddleware } from "../middleware/auth.middleware";

const router = Router();


router.post("/", AuthMiddleware, CreateCar);


router.get("/", AuthMiddleware, GetCars);


router.get("/:id", AuthMiddleware, GetCar);

router.put("/:id", AuthMiddleware, UpdateCar);

router.delete("/:id", AuthMiddleware, DeleteCar);

export default router;