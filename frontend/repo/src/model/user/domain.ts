import type { EntityId } from "../../legacy/types"

export interface IUserModel {
    id: EntityId
    account: string
    password: string
    email: string
    phone: string
    nickname: string
    avatarResourceId: string
    createdAt: string
    updatedAt: string
}

export type IUserPublicModel = Omit<IUserModel, "password">
