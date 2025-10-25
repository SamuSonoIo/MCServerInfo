import mongoose from "mongoose";

mongoose.connect(process.env.DATABASE_URL!);

export const database = mongoose.connection;

database.once("open", () => {
	console.log("[MongoDB]: Successfully connected");
});

database.on("error", (error) => console.error(`[MongoDB] Error: ${error}`));
