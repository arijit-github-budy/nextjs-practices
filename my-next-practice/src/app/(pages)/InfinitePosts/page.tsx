'use client'
import { keepPreviousData, QueryFunctionContext, useInfiniteQuery, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

// ## Need make keys for every api requests ###
// /post             ["posts"]
// /posts/1          ["posts", post.id]
// /posts/1/omments  ["posts", post.id, "comments"]

function fetchPosts({ pageParam }: {pageParam: any}){    
  return axios.get(`http://localhost:4000/posts?_page=${pageParam}&_per_page=10`);
}

export default function InifinitePosts() {
 const queryRes =  useInfiniteQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
    initialPageParam: 1,
    getNextPageParam: (lastPage, _allPages) => {                
      if (lastPage.data.next) {
        return lastPage.data.next;
      }
       
        return undefined;
    }
  });

  const { ref, inView } = useInView({
    threshold: 1 // Completly reached bottom and start visible the element
  });
  
    const { 
      isLoading, isFetching, isError, data: responseData, error, fetchNextPage, isFetchingNextPage, hasNextPage
    } = queryRes;

  // ## third party way to track bottom
  useEffect(() => {
      // console.warn('hefj', inView, hasNextPage);
    if(inView && hasNextPage){
        
        fetchNextPage();
    }
  }, [inView, fetchNextPage, hasNextPage])

  // ## Traditional way to track bottom
  // function handleScroll() {
  //   const isReachedBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1;
  //   if(isReachedBottom && hasNextPage){
  //     fetchNextPage();
  //   }
  // }

  // useEffect(() => {
  //   window.addEventListener("scroll", handleScroll);
  //   return () => {
  //     window.removeEventListener("scroll", handleScroll)
  //   }
  // }, [hasNextPage])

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
  
  return (
    <main>
      <div>
        {
            responseData?.pages?.map(page => {
                return page?.data?.data?.map((post: any) => {
                    return (
                        <div>
                            <p>UserId: {post.userId}</p>
                            <p>Id: {post.id}</p>
                            <p>Title: {post.title}</p>
                            <p>Body: {post.body}</p>
                            <hr />
                        </div>
                    )
                })
            })
        }
        <div ref={ref} style={{ height: 150, width: 150, backgroundColor: 'red' }}>{isFetchingNextPage ? 'Loading...' : "No more data"}</div>
      </div>
    </main>
  );
}
