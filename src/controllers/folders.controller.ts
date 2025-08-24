// src/controllers/folders.controller.ts
import { Request, Response } from "express";
import Folder from "../models/folder.model";
import File from "../models/file.model";

export const createFolder = async (req: Request, res: Response) => {
  try {
    const folder = new Folder({
      name: req.body.name,
      parent: req.body.parent || null,
      owner: req.user?.id, // needs auth middleware
    });
    await folder.save();
    res.status(201).json(folder);
  } catch (err) {
    res.status(500).json({ message: "Error creating folder" });
  }
};

export const getFolder = async (req: Request, res: Response) => {
  try {
    const folder = await Folder.findById(req.params.id);
    if (!folder) return res.status(404).json({ message: "Folder not found" });

    const folders = await Folder.find({ parent: folder._id, isDeleted: false });
    const files = await File.find({ folder: folder._id, isDeleted: false });

    res.json({ folder, folders, files });
  } catch (err) {
    res.status(500).json({ message: "Error fetching folder" });
  }
};

export const updateFolder = async (req: Request, res: Response) => {
  try {
    const folder = await Folder.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!folder) return res.status(404).json({ message: "Folder not found" });
    res.json(folder);
  } catch (err) {
    res.status(500).json({ message: "Error updating folder" });
  }
};

export const deleteFolder = async (req: Request, res: Response) => {
  try {
    const folder = await Folder.findByIdAndUpdate(
      req.params.id,
      { isDeleted: true },
      { new: true }
    );
    if (!folder) return res.status(404).json({ message: "Folder not found" });
    res.json({ message: "Folder moved to trash" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting folder" });
  }
};
