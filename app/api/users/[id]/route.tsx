import { NextRequest, NextResponse } from "next/server";
import userObject from "../schema";
import rizzma from "@/prisma/client";

export async function GET(request:NextRequest,props:{params: {id:string}}){
    const user = await rizzma.user.findUnique({
        where:{id: props.params.id}
    })
    if(!user)
        return NextResponse.json({error:"User not found"},{status:404})
    return NextResponse.json(user)
}

export async function PUT(request:NextRequest,props:{params:{id:string}}){
    const body = await request.json();
    const validate = userObject.safeParse(body);
    if(!validate.success)
        return NextResponse.json(validate.error,{status:400})
    const user  = await rizzma.user.findUnique({
        where:{id: props.params.id}
    })
    if(!user)
        return NextResponse.json({error: "User not found"},{status:400})
    const updatedUser = await rizzma.user.update({
        where: {id: user.id},
        data: {
            name: body.name,
            email: body.email
        }
    })
    return NextResponse.json(updatedUser);
}

export async function DELETE(request:NextRequest,{params}:{params:{id:string}}){

    const user = await rizzma.user.findUnique({
        where: {id: params.id}
    })
    if(!user)
        return NextResponse.json({error: "User not found"},{status:404});
    const deletedUser = await rizzma.user.delete({
        where:{id: params.id}
    })
    return NextResponse.json(deletedUser);
}