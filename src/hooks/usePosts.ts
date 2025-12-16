import { useState, useEffect } from "react";
import { fetchPosts } from "@/api/posts";
import { Post } from "@/types";

interface Posts {
  search?: string;
  page?: number;
}

export const usePosts = ({ search, page = 1 }: Posts = {}) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const loadPosts = async () => {
      const result = await fetchPosts({ search, page });
      setPosts(result.posts);
      setTotal(result.total);
    };

    loadPosts();
  }, [search, page]);

  return { posts, total };
};
