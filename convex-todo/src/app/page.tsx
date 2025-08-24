"use client"

import { useQuery } from "convex/react";
import { api } from "@/../convex/_generated/api";

export default function Home() {
  const todos = useQuery(api.totos.getTodos);

  return (
    <div className={"container mx-auto px-4 py-8"}>
      <h1 className={"text-2xl font-bold"}>Tasks</h1>
      <button className={"bg-gray-200 p-2 hover:bg-gray-400 rounded-xl"}>Add Task</button>
      <ul className={"mt-4"}>
        {todos?.map(todo => {
          return (
            <div key={todo._id}>
              <p>{todo.title}</p>
            </div>
          )
        })}
      </ul>
    </div>
  );
}
