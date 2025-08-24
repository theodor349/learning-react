"use client"

import {Authenticated, Unauthenticated, useQuery} from "convex/react";
import {api} from "../../../convex/_generated/api";
import {SignOut} from "@/components/auth/signOut";
import {SignIn} from "@/components/auth/signIn";

export default function NavBar() {
  const user = useQuery(api.users.viewer);

  return (
    <div>
      <Authenticated>
        <div className={"flex justify-between items-center px-4 py-2"}>
          <h1 className="text-lg font-bold">Welcome {user?.name}</h1>
          <SignOut/>
        </div>
      </Authenticated>
      <Unauthenticated>
        <SignIn/>
      </Unauthenticated>
    </div>
  );
}