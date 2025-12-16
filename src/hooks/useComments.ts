import { useState, useEffect } from "react";
import { fetchAllComments } from "@/api/comments";
import { Comment } from "@/types";

export const useComments = () => {
  const [comments, setComments] = useState<Comment[]>([]);

  useEffect(() => {
    const loadComments = async () => {
      const data = await fetchAllComments();
      setComments(data);
    };

    loadComments();
  }, []);

  return { comments };
};
