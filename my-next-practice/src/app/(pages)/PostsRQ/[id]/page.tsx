'use client'
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useParams } from 'next/navigation'
import React from 'react'

function fetchingTodo (id: any){
  return axios.get(`http://localhost:4000/posts/${id}`);
}

const page = () => {
    const {id} = useParams();

     const queryRes =  useQuery({
      queryKey: ["posts", id],
      queryFn: () => fetchingTodo(id),
      // staleTime: 30 * 1000, // Now next 30 second api will not be called and fetch from cache
      // refetchInterval: 2 * 1000, // Api will call every 2 second interval
      // refetchIntervalInBackground: true, // Api will call at interval in background, even current tab is focused out
      // enabled: false // Not trigger api call during component mount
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
    <div>
       <div>
          <p>UserId: {responseData?.data.userId}</p>
          <p>Id: {responseData?.data.id}</p>
          <p>Title: {responseData?.data.title}</p>
          <p>Body: {responseData?.data.body}</p>
        </div>
    </div>
  )
}

export default page
