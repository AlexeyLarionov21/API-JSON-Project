import { Post } from "@/types";

const DATA_URL = "https://jsonplaceholder.typicode.com";

interface FetchPostsParams {
  search?: string;
  page?: number;
  limit?: number;
}

export const fetchPosts = async ({
  search,
  page = 1,
  limit = 10,
}: FetchPostsParams = {}): Promise<{ posts: Post[]; total: number }> => {
  const params = new URLSearchParams();

  if (search && search.trim()) {
    params.append("title_like", search.trim());
  }

  const start = (page - 1) * limit;
  params.append("_start", start.toString());
  params.append("_limit", limit.toString());

  const response = await fetch(`${DATA_URL}/posts?${params.toString()}`);
  const posts = await response.json();

  const totalResponse =
    search && search.trim()
      ? await fetch(
          `${DATA_URL}/posts?title_like=${encodeURIComponent(search.trim())}`
        )
      : await fetch(`${DATA_URL}/posts`);
  const allPosts = await totalResponse.json();
  const total = allPosts.length;

  return { posts, total };
};

export const fetchPostById = async (id: number): Promise<Post> => {
  const response = await fetch(`${DATA_URL}/posts/${id}`);
  return response.json();
};
