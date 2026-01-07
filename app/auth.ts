import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import { PrismaAdapter } from "@auth/prisma-adapter"
import rizzma from "@/prisma/client"
 import Credentials from "next-auth/providers/credentials" 
 import bcrypt from 'bcryptjs'
import GitHub from "next-auth/providers/github"
  
export const { auth, handlers, signIn, signOut } = NextAuth({
  adapter:PrismaAdapter(rizzma),
  providers: [
    Credentials({
  name: "Credentials",
  credentials: {
    email: { label: "Email", type: "email" },
    password: { label: "Password", type: "password" },
  },

  async authorize(credentials) {
    if (
      !credentials ||
      typeof credentials.email !== "string" ||
      typeof credentials.password !== "string"
    ) {
      return null;
    }

    const user = await rizzma.user.findUnique({
      where: { email: credentials.email }, // ✅ TS satisfied
    });

    if (!user) return null;
    if (!user.hashedPassword) return null;
    const isValid = await bcrypt.compare(
      credentials.password,
      user.hashedPassword
    );

    return isValid ? user : null;
  },
}),
    Google({
      clientId: process.env.NEXT_GOOGLE_AUTH_ID!,
      clientSecret: process.env.NEXT_GOOGLE_SECRET!,
    }),
    GitHub({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    })
  ],
    session:{
      strategy:'jwt'
    },
    pages :{
      signIn: '/signin'
    },
    callbacks: {
    /**
     * 🧩 Automatically link OAuth accounts to existing credential users if emails match
     */
    async signIn({ user, account }) {
      if (account?.provider === "credentials") return true

      // Check if this user already exists (credentials user)
      const existingUser = await rizzma.user.findUnique({
        where: { email: user.email! },
        include: { accounts: true },
      })
      console.log(existingUser)
      if(!account) return false;
      if (existingUser) {
        // If provider is not yet linked, link it now
        const isLinked = existingUser.accounts.some(
          (acc) => acc.provider === account.provider
        )

        if (!isLinked) {
          await rizzma.account.create({
            data: {
              userId: existingUser.id,
              type: account.type,
              provider: account.provider,
              providerAccountId: account.providerAccountId,
              access_token: account.access_token,
              token_type: account.token_type,
              scope: account.scope,
            },
          })
        }

        return true
      } 

      return true
    },
  },
})