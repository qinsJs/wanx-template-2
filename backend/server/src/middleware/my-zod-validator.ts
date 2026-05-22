import { zValidator } from "@hono/zod-validator";
import { HTTP_STATUS, RESP_CODE, nok } from "contracts";
import type { ZodType } from "zod";

type ZodValidatorType = "json" | "query" | "param" | "header";
type ZodValidatorSchema = ZodType;

function getFirstIssueMessage(error: { issues: { message: string }[] }): string {
    return error.issues[0]?.message ?? "参数错误";
}

/**
 * Hono + Zod 的统一校验中间件。
 *
 * - 默认校验 JSON body
 * - 校验失败时，统一返回 contracts 中定义的响应结构
 * - 成功时交还给后续 handler，validated data 可通过 c.req.valid(type) 读取
 */
export function mValidator<T extends ZodValidatorSchema>(
    schema: T,
    type: ZodValidatorType = "json",
) {
    return zValidator(type, schema, (result, c) => {
        if (result.success) {
            return;
        }

        const message = getFirstIssueMessage(result.error);

        return c.json(
            nok(RESP_CODE.PARAM_ERROR, message),
            HTTP_STATUS.BAD_REQUEST,
        );
    });
}
