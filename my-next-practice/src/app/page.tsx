// import styles from "./page.module.css";
'use client'
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";

async function fetchingTodos (){
  return axios.get(`http://localhost:4000/posts`);
}

export default function Home() {
  const [isLoading, setLoading] = useState(false);
  const [isError, setError] = useState(null);
  const [responseData, setResponseData] = useState([]);
 
  useEffect(() => {
     const fetchData = async () => {
      setLoading(true);
      try {
        const result = await fetchingTodos();
        setResponseData(result.data); // axios puts the actual data here
      } catch (error: any) {
        setError(error.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);
  // const { data } = responseData as any;

  if(isLoading) {
    return <main>
      <div>
        <h2>Loading....</h2>
      </div>
    </main>
  }

  if(!isLoading && isError) {
    return <main>
      <div>
        <h2>{JSON.stringify(isError)}</h2>
      </div>
    </main>
  }
  
  return (
    <main>

      <div>
        {
         responseData?.map((post: any) => (
            <>
              <div key={post.id}>
                <p>UserId: {post.userId}</p>
                <p>Id: {post.id}</p>
                <p>Ttitle: {post.title}</p>
                <p>Body: {post.body}</p>
              </div>
              <hr />
            </>
          ))
        }
      </div>
    </main>
  );
}
