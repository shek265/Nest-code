import rizzma from "@/prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { z} from 'zod';
import bcrypt from 'bcryptjs';

const userObject = z.object({
    email: z.email(),
    password: z.string().min(5),
    name: z.string().min(3)
});

export async function POST(request: NextRequest){

const body = await request.json();
const userBody = userObject.safeParse(body);

if(!userBody.success)
    return NextResponse.json({error:userBody.error.message},{status:400});

const user = await rizzma.user.findUnique({where:{email: body.email}})
if(user)
    return NextResponse.json({error:"User Alreay exist"},{status:400});

const hashedPassword = await bcrypt.hash(body.password,10);

const NewUser = await rizzma.user.create({
    data:{
        email: body.email,
        name: body.name,
        hashedPassword
    }
})

if(NewUser)
    return NextResponse.json({
        message: "user created successfully"
})

}