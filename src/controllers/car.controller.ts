import { Request, Response } from "express";
import CarModel from "../data/models/car.model";

// Create a new car
export const CreateCar = async (req: Request, res: Response) => {
    try {
        const car = await CarModel.create(req.body);

        res.status(201).json({
            data: car,
            status: "Car created successfully"
        });

    } catch (error) {
        console.log(error);

        res.status(400).json({
            message: "Error creating car",
            data: null
        });
    }
};

// Get all cars
export const GetCars = async (req: Request, res: Response) => {
    try {
        const cars = await CarModel.find();

        res.status(200).json({
            data: cars,
            status: "Cars retrieved successfully"
        });

    } catch (error) {
        console.log(error);

        res.status(400).json({
            message: "Error fetching cars",
            data: null
        });
    }
};

// Get one car
export const GetCar = async (req: Request, res: Response) => {
    const { id } = req.params;

    try {
        const car = await CarModel.findById(id);

        if (!car) {
            res.status(404).json({
                message: "Car not found",
                data: null
            });
            return;
        }

        res.status(200).json({
            data: car,
            status: "Car retrieved successfully"
        });

    } catch (error) {
        console.log(error);

        res.status(400).json({
            message: "Error fetching car",
            data: null
        });
    }
};

// Update a car
export const UpdateCar = async (req: Request, res: Response) => {
    const { id } = req.params;

    try {
        const car = await CarModel.findByIdAndUpdate(
            id,
            req.body,
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!car) {
            res.status(404).json({
                message: "Car not found",
                data: null
            });
            return;
        }

        res.status(200).json({
            data: car,
            status: "Car updated successfully"
        });

    } catch (error) {
        console.log(error);

        res.status(400).json({
            message: "Error updating car",
            data: null
        });
    }
};

// Delete a car
export const DeleteCar = async (req: Request, res: Response) => {
    const { id } = req.params;

    try {
        const car = await CarModel.findByIdAndDelete(id);

        if (!car) {
            res.status(404).json({
                message: "Car not found",
                data: null
            });
            return;
        }

        res.status(200).json({
            data: car,
            status: "Car deleted successfully"
        });

    } catch (error) {
        console.log(error);

        res.status(400).json({
            message: "Error deleting car",
            data: null
        });
    }
};