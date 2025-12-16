"use client";

import { use, useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { fetchPostById } from "@/api/posts";
import { Post } from "@/types";
import { useComments } from "@/hooks/useComments";
import CommentCard from "@/components/CommentCard/CommentCard";
import styles from "./page.module.scss";

interface PostPageProps {
  params: Promise<{ id: string }>;
}

export default function PostPage({ params }: PostPageProps) {
  const { id } = use(params);
  const postId = parseInt(id);
  const searchParams = useSearchParams();
  const search = searchParams.get("search") || "";
  const page = searchParams.get("page") || "1";

  const [post, setPost] = useState<Post | null>(null);
  const { comments: allComments } = useComments();

  useEffect(() => {
    const loadPost = async () => {
      const data = await fetchPostById(postId);
      setPost(data);
    };
    loadPost();
  }, [postId]);

  const comments = allComments.filter((c) => c.postId === postId);

  const backHref =
    search || page !== "1"
      ? `/posts?search=${encodeURIComponent(search)}&page=${page}`
      : "/posts";

  return (
    <div className="container">
      <div className={styles.header}>
        <Link href={backHref} className={styles["header__back-link"]}>
          <button className={styles["header__back-button"]}>Назад</button>
        </Link>
      </div>

      <div className={styles.post}>
        <h1 className={styles["post__title"]}>{post?.title}</h1>
        <p className={styles["post__body"]}>{post?.body}</p>
      </div>

      {comments.length > 0 && (
        <div className={styles.comments}>
          <h2 className={styles["comments__title"]}>Комментарии</h2>
          {comments.map((comment) => (
            <CommentCard key={comment.id} comment={comment} />
          ))}
        </div>
      )}
    </div>
  );
}
