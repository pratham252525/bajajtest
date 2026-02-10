import express from "express";
import bfhlRoutes from "./routes/bfhl.routes.js";

const app = express();

app.use(express.json());
app.use("/", bfhlRoutes);

app.use((err, req, res, next) => {
    console.error(error);
    res.status(500).json({
        is_success:false,
        official_email:process.env.OFFICIAL_EMAIL,
        error:"Internal Server Error"
    });
});

export default app;