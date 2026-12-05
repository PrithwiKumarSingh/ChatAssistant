"use client"
import { ModeToggle } from "@/components/ui/mode-toggle";
import { UserButton} from "@clerk/nextjs"
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";

interface dataTypes {
  userId : number;
  id : number; 
  title : string;
  compelte: boolean;
}

export default function Home() {
  const {isLoading, error, data} = useQuery({
    queryKey: ["prithwi"],
    queryFn: async ()=>{
      const res = await fetch("https://jsonplaceholder.typicode.com/todos");
      const data = await res.json()
      return data
    }
  })

  

  if(isLoading){
    return <h1 className="text-4xl">Loading...........</h1>
  }

  if(error){
    return <h1 className="text-4xl text-red-500">Something went wrong...</h1>
  }

  if(!data){
    return <h1>Data not found</h1>
  }
  console.log(data[0]);

  return (
    <div>
        <div className="flex flex-wrap m-6">
            {
              data.map(todo => <div className="p-4 m-2 border rounded flex items-center gap-2">
                  <h1>{todo.title}</h1>
                  <div>
                    {
                      todo.compelte? <div className="h-4 w-4 bg-green-500 rounded-2xl"></div> : <div className="h-4 w-4 bg-red-500 rounded-2xl"></div>
                    }
                  </div>
              </div>
              )
            }
        </div>
    </div>
  );
}
