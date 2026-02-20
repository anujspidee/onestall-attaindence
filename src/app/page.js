
"use client"
import { Button } from "@/components/ui/button";
import {RegisterLink, LoginLink} from "@kinde-oss/kinde-auth-nextjs/server";
import Image from "next/image";
import { redirect } from "next/navigation";
import { useEffect } from "react";

export default function Home() {

  // useEffect(() => {
  //   redirect('/api/auth/login?post_login_redirect_url=/dashboard')
  // },[])
  return (
    <div>
      <h1 className="flex justify-center items-center ">Wellcome to home</h1>
     </div>
  );
}
