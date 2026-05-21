'use client'
import { useInfiniteQuery, useMutation, useQuery, QueryClient, useQueryClient } from '@tanstack/react-query';
import axios from "axios";
import { useState } from "react";

// ## Need make keys for every api requests ###
// /post             ["posts"]
// /posts/1          ["posts", post.id]
// /posts/1/omments  ["posts", post.id, "comments"]

function fetchPosts({ pageParam }: {pageParam: any}){    
  return axios.get(`http://localhost:4000/posts?_page=${pageParam}&_per_page=10`);
}

function addPost(post: any){
    return axios.post(`http://localhost:4000/posts`, post);
}

export default function CreatePost() {
const [postData, setPostData] = useState({
    userId: 1,
    id: '',
    title: '',
    body: ''
});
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

  const queryClient = useQueryClient();

//   const { mutate: createPostMutation } = useMutation({
//     mutationFn: addPost,
//     onSuccess: () => {
//         queryClient.invalidateQueries("posts" as any)
//     }
//   })

// // Prevent extra get api call to get latest added posts
//   const { mutate: createPostMutation } = useMutation({
//     mutationFn: addPost,
//     onSuccess: (newPost) => {
//         queryClient.setQueryData(["posts"], (oldQueryData: any) => {
//            if(!oldQueryData) return oldQueryData;

//            const updatePages = [...oldQueryData.pages];

//            updatePages[0] = {
//                 ...updatePages[0],
//                 data: {
//                     ...updatePages[0].data,
//                     data: [newPost.data, ...updatePages[0].data.data]
//                 }
//             }
//             return {
//                 ...oldQueryData,
//                 pages: updatePages
//             }
//         })
//     }
//   })

// Now optimatically update
  const { mutate: createPostMutation, isPending } = useMutation({
    mutationFn: addPost,
    onMutate: async (newPost) => {
        await queryClient.cancelQueries(["posts"] as any);
        const previousPostData = queryClient.getQueryData(["posts"]);
        // throw new Error("cjfk");
        queryClient.setQueryData(["posts"], (oldQueryData: any) => {
               if(!oldQueryData) return oldQueryData;

           const updatePages = [...oldQueryData.pages];

           updatePages[0] = {
                ...updatePages[0],
                data: {
                    ...updatePages[0].data,
                    data: [newPost.data, ...updatePages[0].data.data]
                }
            }
            return {
                ...oldQueryData,
                pages: updatePages
            }
        })

        return {
            previousPostData
        }
    },
    onError: (_error, _post, context) => {
        queryClient.setQueryData(["posts"], context);
    },
    onSettled: () => {
        queryClient.invalidateQueries(["posts"] as any);
    }
  })
  
    const { 
      isLoading, isFetching, isError, data: responseData, error
    } = queryRes;

    console.warn('isPending', isPending);
    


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

  const handleChange = (event: any) => {
    let name = event.target.name;
    let value = event.target.value;
    
    setPostData((prev) => {
        return {
            ...prev,
            [name]: value
        }
    })
  }

  const handleSubmit = (event: any) => {
    event.preventDefault();
    let postData = {
        userId: 1,
        id: crypto.randomUUID(),
        title: event.target.elements.title.value,
        body: event.target.elements.body.value,
    }
    console.log(postData);
    createPostMutation(postData);
  }
  
  return (
    <main>
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" name="title" placeholder="Title" onChange={handleChange}/>
                <input type="text" name="body"  placeholder="Body" onChange={handleChange}/>
                <button type="submit">Create post</button>
            </form>
        </div>
      <div>
        {
            responseData?.pages?.map(page => {
                return page?.data?.data?.map((post: any) => {
                    return (
                        <div key={post?.id}>
                            <p>UserId: {post?.userId}</p>
                            <p>Id: {post?.id}</p>
                            <p>Title: {post?.title}</p>
                            <p>Body: {post?.body}</p>
                            <hr />
                        </div>
                    )
                })
            })
        }
      </div>
    </main>
  );
}
