import mongoose, { Schema, Document } from "mongoose";

export interface IFile extends Document {
  name: string;
  size: number;
  type: string;
  folder: mongoose.Types.ObjectId;
  owner: mongoose.Types.ObjectId;
  url: string;
  starred: boolean;
  isDeleted: boolean;
  createdAt: Date;
}

const fileSchema = new Schema<IFile>(
  {
    name: { type: String, required: true },
    size: { type: Number, required: true },
    type: { type: String, required: true },
    folder: { type: Schema.Types.ObjectId, ref: "Folder", required: true },
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
    url: { type: String, required: true },
    starred: { type: Boolean, default: false },
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const File = mongoose.model<IFile>("File", fileSchema);
export default File;
