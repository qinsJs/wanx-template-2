import { createTokenInfo, tokenRepo } from "repo"
import type { ITokenModel } from "repo"
import { useAuthStore } from "../../../../stores"

export interface ILoginTokenInput {
    userId: string
}

export async function saveLoginToken(input: ILoginTokenInput): Promise<ITokenModel> {
    const token = createTokenInfo({
        userId: input.userId,
    })

    return tokenRepo.save(token)
}

export function getClientToken(): string {
    const auth = useAuthStore()
    if (!auth.token) {
        auth.loadToken()
    }

    return auth.token
}

export async function getLoginUserId(): Promise<string | null> {
    const token = getClientToken()

    if (!token) {
        return null
    }

    return tokenRepo.getUserIdByToken(token)
}

export async function clearLoginToken(): Promise<void> {
    const token = getClientToken()

    if (token) {
        await tokenRepo.delete(token)
    }
}
