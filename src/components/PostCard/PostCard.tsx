"use client";

import { Post } from "@/types";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import styles from "./PostCard.module.scss";

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const searchParams = useSearchParams();
  const search = searchParams.get("search") || "";
  const page = searchParams.get("page") || "1";

  const href =
    search || page !== "1"
      ? `/posts/${post.id}?search=${encodeURIComponent(search)}&page=${page}`
      : `/posts/${post.id}`;

  return (
    <div className={styles["post-card"]}>
      <Link href={href}>
        <h2 className={styles["post-card__title"]}>{post.title}</h2>
      </Link>
      <p className={styles["post-card__body"]}>{post.body}</p>
    </div>
  );
}
