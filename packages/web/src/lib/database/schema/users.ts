import mongoose, { Schema, model, models, Document } from "mongoose";

export interface User extends Document {
  name: string;
  email: string;
  image: string;
  stripeCustomerId: string;
  emailVerified: boolean;
  updatedAt: Date;
  createdAt: Date;
  description: string;
}

const UserSchema = new Schema<User>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    image: { type: String },
    emailVerified: { type: Boolean, default: false },
    stripeCustomerId: { type: String, default: null },
    description: { type: String, default: "No bio yet" },
  },
  { timestamps: true, collection: "user" },
);

// Previene errori di "model already compiled" durante hot reload
export const UserModel = (models.user || model<User>("user", UserSchema)) as mongoose.Model<User>;
