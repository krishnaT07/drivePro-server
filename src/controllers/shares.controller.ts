import { Request, Response } from "express";
import { prisma } from "../config/db";
import { AuthedRequest } from "../middleware/auth"; // Correct import path
import { randomBytes } from "crypto";
import argon2 from "argon2";

// 📌 Share with a user
export const createShare = async (req: AuthedRequest, res: Response) => {
  const { resourceType, resourceId, granteeUserId, role } = req.body;

  const share = await prisma.share.create({
    data: {
      resourceType,
      resourceId,
      granteeId: granteeUserId,

      role,
      createdById: req.userId!
    }
  });

  res.status(201).json({ share });
};

// 📌 Get all shares for a resource
export const getShares = async (req: AuthedRequest, res: Response) => {
  const { type, id } = req.params;
  const shares = await prisma.share.findMany({
    where: { resourceType: type as "file" | "folder", resourceId: id },
    include: { grantee: { select: { id: true, email: true, name: true } } }
  });
  res.json({ shares });
};

// 📌 Remove a share
export const deleteShare = async (req: AuthedRequest, res: Response) => {
  await prisma.share.delete({ where: { id: req.params.id } });
  res.status(204).end();
};

// 📌 Create a public link
export const createLinkShare = async (req: AuthedRequest, res: Response) => {
  const { resourceType, resourceId, expiresAt, password } = req.body;
  const token = randomBytes(24).toString("hex");
  const passwordHash = password ? await argon2.hash(password) : null;

  const link = await prisma.linkShare.create({
    data: {
      fileId: resourceId,         
  link: "some-generated-link",
      resourceType,
      resourceId,
      token,
      passwordHash,
      expiresAt: expiresAt ? new Date(expiresAt) : null,
      createdById: req.userId!
    }
  });

  res.status(201).json({
    url: `${process.env.APP_URL}/share/${token}`,
    link
  });
};

// 📌 Resolve a public link
export const resolveLink = async (req: Request, res: Response) => {
  const { token } = req.params;
  const { password } = req.body;

  const link = await prisma.linkShare.findUnique({ where: { token } });
  if (!link) return res.status(404).json({ error: "Link not found" });

  if (link.expiresAt && new Date() > link.expiresAt) {
    return res.status(410).json({ error: "Link expired" });
  }

  if (link.passwordHash && !(await argon2.verify(link.passwordHash, password ?? ""))) {
    return res.status(401).json({ error: "Invalid password" });
  }

  res.json({ link });
};
