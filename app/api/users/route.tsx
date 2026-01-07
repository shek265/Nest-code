import { NextRequest, NextResponse } from "next/server";
import userObject from "./schema";
import rizzma from "@/prisma/client";


export async function GET(){
    const user = await rizzma.user.findMany();
    return NextResponse.json(user)
}

export async function POST(request:NextRequest){
    const body = await request.json();
    const validate = userObject.safeParse(body);
    console.log(validate)
    if(!validate.success)
        return NextResponse.json(validate.error,{status:400})

    const user = await rizzma.user.findUnique({
        where:{ email: body.email}
    })
    if(user)
        return NextResponse.json({"error":"user already exist"},{status:400})
    const newUser = await rizzma.user.create({
        data: {
            name: body.name,
            email: body.email
        }
    })
    return NextResponse.json(newUser,{status:201})
}