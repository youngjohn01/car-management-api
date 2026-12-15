import { Schema } from "mongoose";
import { Car } from "../../type/type";

export const CarSchema = new Schema<Car>({
    brand: {
        type: String,
        required: [true, "Please provide the car brand"]
    },
    _model: {
        type: String,
        required: [true, "Please provide the car model"]
    },
    price: {
        type: Number,
        required: [true, "Please provide the car price"]
    },
    engine: {
        type: String,
        required: [true, "Please provide the engine type"]
    },
    wheels: {
        type: String,
        required: [true, "Please provide the number of wheels"]
    },
    type: {
        type: String,
        enum: ["AUTOMATIC", "MANUAL"],
        required: [true, "Please select the transmission type"]
    },
    year: {
        type: Number,
        required: [true, "Please provide the car year"]
    },
    milage: {
        type: Number,
        required: [true, "Please provide the car mileage"]
    }
}, {
    timestamps: true
});