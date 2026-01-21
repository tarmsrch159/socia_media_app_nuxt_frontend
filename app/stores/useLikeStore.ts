import { defineStore } from "pinia";
import axios from "axios";
import { BASE_URL, headersConfig } from "~/config/apiConfig";
import { useAuthStore } from "./useAuthStore";

/**
 * Like Store
 * ใช้สำหรับจัดการสถานะการกดไลก์ของแต่ละโพสต์
 */
export const useLikeStore = defineStore("likes", {
  /**
   * state
   * - likes  : เก็บว่า postId นี้ user กดไลก์หรือยัง (true / false)
   * - counts : เก็บจำนวนไลก์ของแต่ละโพสต์
   */
  state: () => ({
    likes: {} as Record<number, boolean>,
    counts: {} as Record<number, number>,
  }),

  actions: {
    /**
     * setLike
     * ใช้ set ค่าสถานะไลก์และจำนวนไลก์ของโพสต์
     *
     * @param postId - ID ของโพสต์
     * @param liked - สถานะการกดไลก์ (true = ไลก์แล้ว)
     * @param count - จำนวนไลก์ล่าสุด
     */
    setLike(postId: number, liked: boolean, count: number) {
      this.likes[postId] = liked;
      this.counts[postId] = count;
    },

    /**
     * toggleLike
     * เรียก API เพื่อกดไลก์ / ยกเลิกไลก์
     * Backend จะเป็นคนตัดสินว่า "like" หรือ "unlike"
     */
    async toggleLike(postId: number) {
      // ดึง access token จาก auth store
      const authStore = useAuthStore();

      // เรียก API toggle like
      const res = await axios.post(
        `${BASE_URL}/api/posts/${postId}/like`,
        {}, // body ไม่ต้องส่งอะไร
        headersConfig(authStore.access_token) // แนบ Authorization header
      );

      // อัปเดต state จาก response ที่ได้จาก backend
      this.setLike(
        postId,
        res.data.liked, // สถานะไลก์ล่าสุด
        res.data.likes_count // จำนวนไลก์ล่าสุด
      );
    },
  },
});
