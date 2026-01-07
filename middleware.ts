import { auth } from "./app/auth"
import { NextResponse } from "next/server"

export default auth((req:any) => {
      console.log(req.auth)
  if (!req.auth) {
    // Not signed in → redirect to login
    return NextResponse.redirect(new URL("/api/auth/signin", req.url))
  }
})


export const config = {
    matcher: ['/users/:id*']
}