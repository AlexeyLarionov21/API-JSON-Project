import { Comment } from "@/types";

const DATA_URL = "https://jsonplaceholder.typicode.com";

export const fetchAllComments = async (): Promise<Comment[]> => {
  const response = await fetch(`${DATA_URL}/comments`);
  return response.json();
};
