import rizzma from "@/prisma/client";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import z, { email, string } from "zod";

interface bodyData{
    email: string,
    password: string
}

const verify = z.object({
    email: email(),
    password: string().max(20)
})

export async function PATCH(request:NextRequest){
    const body:bodyData = await request.json();

    const verified = verify.safeParse(body);

    if(verified.error)
        return NextResponse.json({"error": verified.error.message},{status:500})
    const hashed = await bcrypt.hash(body.password,10)

    const result = await rizzma.user.update({
        where: {email: body.email},
        data:{hashedPassword:hashed}
    });

if(result){
    return NextResponse.json({"message": "Password Changes"},{status:201})
}

}