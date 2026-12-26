import type { UserRole } from "./generated/prisma/client"
import NextAuth, { type DefaultSession } from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      role: UserRole
      username: string
    } & DefaultSession["user"]
  }
}

declare module "next-auth" {
  interface User {
    authVersion?: number
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    authVersion?: number
  }
}
