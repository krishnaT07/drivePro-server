import { Response } from "express";
import { prisma } from "../config/db";
import { AuthedRequest } from "../middleware/auth"; // Correct import path


// 📌 Search by name (files + folders)
export const searchResources = async (req: AuthedRequest, res: Response) => {
  const query = String(req.query.q || "").toLowerCase();
  if (!query) return res.json({ files: [], folders: [] });

  const [files, folders] = await Promise.all([
    prisma.file.findMany({
      where: {
        ownerId: req.userId!,
        isDeleted: false,
        name: { contains: query, mode: "insensitive" }
      }
    }),
    prisma.folder.findMany({
      where: {
        ownerId: req.userId!,
        isDeleted: false,
        name: { contains: query, mode: "insensitive" }
      }
    })
  ]);

  res.json({ files, folders });
};

// 📌 Recent files (last 20 edited/uploaded)
export const getRecent = async (req: AuthedRequest, res: Response) => {
  const files = await prisma.file.findMany({
    where: { ownerId: req.userId!, isDeleted: false },
    orderBy: { updatedAt: "desc" },
    take: 20
  });
  res.json({ files });
};

// 📌 Star/unstar resource
export const toggleStar = async (req: AuthedRequest, res: Response) => {
  const { resourceType, resourceId } = req.body;
  const existing = await prisma.star.findUnique({
    where: { userId_resourceType_resourceId: { userId: req.userId!, resourceType, resourceId } }
  });

  if (existing) {
    await prisma.star.delete({
      where: { userId_resourceType_resourceId: { userId: req.userId!, resourceType, resourceId } }
    });
    return res.json({ starred: false });
  } else {
    await prisma.star.create({ data: { userId: req.userId!, resourceType, resourceId } });
    return res.json({ starred: true });
  }
};

// 📌 Get all starred
export const getStarred = async (req: AuthedRequest, res: Response) => {
  const stars = await prisma.star.findMany({
    where: { userId: req.userId! }
  });
  res.json({ stars });
};

// 📌 Get trash (deleted files + folders)
export const getTrash = async (req: AuthedRequest, res: Response) => {
  const [files, folders] = await Promise.all([
    prisma.file.findMany({ where: { ownerId: req.userId!, isDeleted: true } }),
    prisma.folder.findMany({ where: { ownerId: req.userId!, isDeleted: true } })
  ]);
  res.json({ files, folders });
};

// 📌 Restore from trash
export const restoreResource = async (req: AuthedRequest, res: Response) => {
  const { type, id } = req.params;

  if (type === "file") {
    await prisma.file.update({ where: { id }, data: { isDeleted: false } });
  } else {
    await prisma.folder.update({ where: { id }, data: { isDeleted: false } });
  }

  res.json({ restored: true });
};

// 📌 Permanently delete from trash
export const purgeResource = async (req: AuthedRequest, res: Response) => {
  const { type, id } = req.params;

  if (type === "file") {
    await prisma.file.delete({ where: { id } });
  } else {
    await prisma.folder.delete({ where: { id } });
  }

  res.json({ purged: true });
};
