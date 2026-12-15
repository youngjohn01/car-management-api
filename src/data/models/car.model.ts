import mongoose from "mongoose";
import { Car } from "../../type/type";
import { CarSchema } from "../schemas/car.schema";

const CarModel = mongoose.model<Car>("Car", CarSchema);

export default CarModel;