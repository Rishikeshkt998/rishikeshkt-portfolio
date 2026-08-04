import mongoose, { Schema, model, models } from "mongoose";

export interface IContact {
  name: string;
  email: string;
  message: string;
  type: "email" | "hire";
  createdAt?: Date;
}

const ContactSchema = new Schema<IContact>(
  {
    name:    { type: String, required: true, trim: true },
    email:   { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    type:    { type: String, enum: ["email", "hire"], default: "email" },
  },
  { timestamps: true }
);

const Contact = models.Contact || model<IContact>("Contact", ContactSchema);
export default Contact;
