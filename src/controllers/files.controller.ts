import { Request, Response } from "express";
import { prisma } from "../config/db";
import { AuthedRequest } from "../middleware/auth"; // Correct import path
import { fileInitSchema, fileCompleteSchema } from "../utils/validators";
import { objectKeyFor } from "../services/storage";
import { initMultipart, presignPart, completeMultipart } from "../services/s3";
import { env } from "../config/env";


// 📌 Step 1: Init multipart upload
export const initFileUpload = async (req: AuthedRequest, res: Response) => {
  const body = fileInitSchema.parse(req.body);

  const file = await prisma.file.create({
    data: {
      name: body.name,
      mimeType: body.mimeType ?? "application/octet-stream",
      sizeBytes: BigInt(body.sizeBytes),
      size: Number(body.sizeBytes),


      ownerId: req.userId!,
      folderId: body.folderId ?? null,
      storageKey: "temp"
    }
  });

  const key = objectKeyFor(req.userId!, body.folderId ?? null, file.id, body.name);
  await prisma.file.update({ where: { id: file.id }, data: { storageKey: key } });

  const { uploadId } = await initMultipart(key, body.mimeType);

  res.json({
    fileId: file.id,
    upload: { method: "multipart", uploadId, bucket: env.S3_BUCKET, key }
  });
};

// 📌 Step 2: Get presigned URL for part
export const getPresignedPartUrl = async (req: AuthedRequest, res: Response) => {
  const key = String(req.query.key);
  const uploadId = String(req.query.uploadId);
  const partNumber = Number(req.query.partNumber);

  const url = await presignPart(key, uploadId, partNumber);
  res.json({ url });
};

// 📌 Step 3: Complete multipart upload
export const completeFileUpload = async (req: AuthedRequest, res: Response) => {
  const body = fileCompleteSchema.parse(req.body);

  const file = await prisma.file.findUnique({ where: { id: body.fileId } });
  if (!file) return res.status(404).json({ error: "File not found" });

  const uploadId = String(req.query.uploadId);
  await completeMultipart(file.storageKey, uploadId, body.parts.map(p => ({ ETag: p.etag, PartNumber: p.partNumber })));

  res.json({ success: true });
};

// 📌 Rename / Move
export const updateFile = async (req: AuthedRequest, res: Response) => {
  const fileId = req.params.id;
  const { name, folderId } = req.body;
  const file = await prisma.file.update({ where: { id: fileId }, data: { name, folderId } });
  res.json({ file });
};

// 📌 Soft delete → Trash
export const deleteFile = async (req: AuthedRequest, res: Response) => {
  const fileId = req.params.id;
  await prisma.file.update({ where: { id: fileId }, data: { isDeleted: true } });
  res.status(204).end();
};
