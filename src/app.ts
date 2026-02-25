import express, { Express } from "express";

// import the item routes from the new routes file
import productRoutes from "./api/v1/routes/productRoutes";

const app: Express = express();

app.use(express.json());

// Route handler for items
app.use("/api/v1", productRoutes);

// Export the app
export default app;