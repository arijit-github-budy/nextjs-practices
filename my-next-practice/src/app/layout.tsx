
import type { Metadata } from "next";
// import "./globals.css";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import Link from "next/link";
import ReactQueryProvider from "@/providers/ReactQueryProvider";

// export const metadata: Metadata = {
//   title: "Next practice app",
//   description: "This a practice concepts app",
// };

const queryClient = new QueryClient(); // provide client

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div style={{
          width: "400px",
          display: 'flex',
          justifyContent: "space-between",
          alignItems: "center",
          gap: "5px",
          padding: "10px"
        }}>
          <Link style={{textDecoration: "none"}} href='/' >Home1</Link>
          <Link style={{textDecoration: "none"}} href='/PostsRQ' >Posts RQ1</Link>
          <Link style={{textDecoration: "none"}} href='/InfinitePosts' >InfinitePosts1</Link>
          <Link style={{textDecoration: "none"}} href='/PostsRQ/createPost' >CreatePost1</Link>
        </div>
        {/* Wrap query client to all over all */}
        <ReactQueryProvider>
          {children}
        </ReactQueryProvider>
      </body>
    </html>
  );
}
