import { Comment } from "@/types";
import styles from "./CommentCard.module.scss";

interface CommentCardProps {
  comment: Comment;
}

export default function CommentCard({ comment }: CommentCardProps) {
  return (
    <div className={styles["comment-card"]}>
      <h3 className={styles["comment-card__name"]}>{comment.name}</h3>
      <p className={styles["comment-card__body"]}>{comment.body}</p>
      <p className={styles["comment-card__email"]}>{comment.email}</p>
    </div>
  );
}
