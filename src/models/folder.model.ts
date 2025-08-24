import mongoose, { Schema, Document } from "mongoose";

export interface IFolder extends Document {
  name: string;
  parent?: mongoose.Types.ObjectId;
  owner: mongoose.Types.ObjectId;
  isDeleted: boolean;
  createdAt: Date;
}

const folderSchema = new Schema<IFolder>(
  {
    name: { type: String, required: true },
    parent: { type: Schema.Types.ObjectId, ref: "Folder", default: null },
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Folder = mongoose.model<IFolder>("Folder", folderSchema);
export default Folder;
