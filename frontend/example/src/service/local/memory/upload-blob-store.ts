const uploadBlobs = new Map<string, Blob>()

export function stageLocalUploadBlob(uploadId: string, blob: Blob): void {
  uploadBlobs.set(uploadId, blob)
}

export function takeLocalUploadBlob(uploadId: string): Blob | null {
  const blob = uploadBlobs.get(uploadId) ?? null
  uploadBlobs.delete(uploadId)
  return blob
}

export function clearLocalUploadBlobs(): void {
  uploadBlobs.clear()
}
