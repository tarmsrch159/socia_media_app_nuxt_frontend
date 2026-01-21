import { defineStore } from "pinia";
import axios from "axios";
import { BASE_URL, headersConfig } from "~/config/apiConfig";
import { useAuthStore } from "./useAuthStore";

export interface CommentUser {
  id: number;
  name: string;
  username: string;
  avatar: string | null;
}

interface Comment {
  id: number;
  user_id: number;
  post_id: number;
  content: string;
  created_time: string;
  user: CommentUser;
}

/**
 * Like Store
 * ใช้สำหรับจัดการสถานะการกดไลก์ของแต่ละโพสต์
 */
export const useCommentStore = defineStore("comments", {
  /**
   * state
   * - likes  : เก็บว่า postId นี้ user กดไลก์หรือยัง (true / false)
   * - counts : เก็บจำนวนไลก์ของแต่ละโพสต์
   */
  state: () => ({
    comments: {} as Record<number, Comment[]>,
  }),

  actions: {
    /**
     * setComments
     * ใช้ set ค่าสถานะไลก์และจำนวนไลก์ของโพสต์
     *
     * @param postId - ID ของโพสต์
     * @param comments - สถานะการกดไลก์ (true = ไลก์แล้ว)
     */
    setComments(postId: number, comments: Comment[]) {
      this.comments[postId] = comments;
    },

    /**
     * fetchComments
     * เรียก API เพื่อขอข้อมูลคอมเมนต์
     */
    async fetchComments(postId: number) {
      // ดึง access token จาก auth store
      const authStore = useAuthStore();

      // ยิง API Comment
      const res = await axios.get(
        `${BASE_URL}/api/posts/${postId}/comments`,
        {
          ...headersConfig(authStore.access_token)
        }// แนบ Authorization header
      );

      // อัปเดต state จาก response ที่ได้จาก backend
      this.setComments(
        postId,
        res.data.data // สถานะไลก์ล่าสุด
      );
    },
  },
});
