// ~/types/post.ts
export interface PostUser {
  id: number;
  name: string;
  avatar: string | null;
  username: string;
  avatar_image: string | null;
}

export interface Post {
  id: number;
  user_id?: number;
  content: string;
  image?: string | null;
  full_image_path?: string | null;
  created_time: string;
  liked: boolean;
  likes_count: number;
  comments_count: number;
  user: PostUser;
}
