import type { IFileResourceModel } from "./port/repository.js";
import type { IUploadSessionModel } from "./port/session.js";

export const useUploadSessionBehavior = (session: IUploadSessionModel) => {
  const complete = () => {
    if (session.status !== "pending") {
      throw new Error("只有 pending 状态可以完成上传");
    }

    if (Date.now() > session.expireAt) {
      throw new Error("上传会话已过期");
    }

    session.status = "completed";
  };

  const expire = () => {
    if (session.status === "completed") {
      throw new Error("已完成的上传不能过期");
    }

    session.status = "expired";
  };

  return {
    complete,
    expire,
  };
};

export const useFileResourceBehavior = (resource: IFileResourceModel) => {
  const markCompleted = (etag?: string) => {
    if (resource.status !== "pending") {
      throw new Error("只有 pending 状态可以完成上传");
    }

    resource.status = "completed";

    if (etag) {
      resource.etag = etag;
    }

  };

  const markFailed = () => {
    if (resource.status !== "pending") {
      throw new Error("只有 pending 状态可以失败");
    }
    resource.status = "failed";
  };

  return {
    markCompleted,
    markFailed,
  };
};