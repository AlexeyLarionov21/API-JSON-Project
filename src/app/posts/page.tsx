"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import SearchBar from "@/components/SearchBar/SearchBar";
import PostCard from "@/components/PostCard/PostCard";
import Pagination from "@/components/Pagination/Pagination";
import styles from "./page.module.scss";
import { usePosts } from "@/hooks/usePosts";
import { useComments } from "@/hooks/useComments";

export default function PostsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const urlSearch = searchParams.get("search") || "";
  const urlPage = parseInt(searchParams.get("page") || "1");

  const [searchValue, setSearchValue] = useState(urlSearch);
  const [currentPage, setCurrentPage] = useState(urlPage);

  const { posts, total } = usePosts({ search: urlSearch, page: urlPage });
  // useComments();

  useEffect(() => {
    setSearchValue(urlSearch);
    setCurrentPage(urlPage);
  }, [urlSearch, urlPage]);

  const handleSearch = () => {
    const trimmed = searchValue.trim();
    const params = new URLSearchParams();
    if (trimmed) {
      params.set("search", trimmed);
    }
    params.set("page", "1");
    router.push(`/posts?${params.toString()}`);
  };

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams();
    if (urlSearch) {
      params.set("search", urlSearch);
    }
    params.set("page", page.toString());
    router.push(`/posts?${params.toString()}`);
  };

  const totalPages = Math.ceil(total / 10);

  return (
    <div className="container">
      <div className={styles.header}>
        <SearchBar
          value={searchValue}
          onChange={setSearchValue}
          onSearch={handleSearch}
        />
      </div>

      <div className={styles["posts-list"]}>
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className={styles.footer}>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </div>
  );
}
