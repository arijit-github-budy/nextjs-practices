'use client'
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import axios from "axios";
import Link from "next/link";

// ## Need make keys for every api requests ###
// /post             ["posts"]
// /posts/1          ["posts", post.id]
// /posts/1/omments  ["posts", post.id, "comments"]

function fetchingTodos (){
  return axios.get(`http://localhost:4000/posts`);
}

export default function Home() {
 const queryRes =  useQuery({
    queryKey: ["posts"],
    queryFn: fetchingTodos,
    // staleTime: 30 * 1000, // Now next 30 second api will not be called and fetch from cache
    // refetchInterval: 2 * 1000, // Api will call every 2 second interval
    // refetchIntervalInBackground: true, // Api will call at interval in background, even current tab is focused out
    // enabled: false // Not trigger api call during component mount
    // placeholderData: keepPreviousData // Cache and keep previous data instead of show loading (use in pagination)
    // retry: false
    // retry: (failureCount, error) => {
      
    // },
    // refetchOnWindowFocus: false // Out focus of window
  });
  const { 
    isLoading, isFetching, isError, data: responseData, error, refetch
  } = queryRes;
  // const { data } = responseData as any;

  if(isLoading) {
    return <main>
      <div>
        <h2>Loading....</h2>
      </div>
    </main>
  }

  if(!isLoading && isError && error) {
    return <main>
      <div>
        <h2>{JSON.stringify(error)}</h2>
      </div>
    </main>
  }

  console.log({isLoading, isFetching})
  
  return (
    <main>
      <div>
        <button onClick={() => refetch()}>Refetch Posts</button>
        {
         responseData?.data?.map((post: any) => (
            <>
              <div key={post.id}>
                <Link href={`PostsRQ/${post.id}`}>
                  <p>UserId: {post.userId}</p>
                  <p>Id: {post.id}</p>
                </Link>
              </div>
              <hr />
            </>
          ))
        }
      </div>
    </main>
  );
}
