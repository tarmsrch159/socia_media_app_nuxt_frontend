import { defineStore } from "pinia";
import { ref } from "vue";
import axios from "axios";
import { BASE_URL, headersConfig } from "~/config/apiConfig";

export interface User {
  id: string;
  name: string;
  email: string;
  username: string;
  bio: string;
  avatar: string;
  cover_photo: string;
}
export interface PostUser {
  id: number;
  name: string;
  avatar: string | null;
  username: string;
}

export interface Post {
  id: number;
  user_id?: number;
  content: string;
  image?: string | null;
  created_time: string;
  liked: boolean;
  likes_count: number;
  comments_count: number;
  user: PostUser;
}

export const useAuthStore = defineStore(
  "authSocialMedia",
  () => {
    const isLoggedIn = ref(false);
    const user = ref<User>({} as User);
    const access_token = ref("");
    const validationErrors = ref(null);
    const isLoading = ref(false);
    const posts = ref<Post[]>([]);

    function setIsloggedIn() {
      isLoggedIn.value = true;
    }

    function setUser(newUser: User) {
      user.value = newUser;
    }

    function setToken(token: string) {
      access_token.value = token;
    }

    function logout() {
      isLoggedIn.value = false;
      user.value = {} as User;
      access_token.value = "";
    }

    async function fetchPostsByUser(userId: string, token: string) {
      try {
        isLoading.value = true;
        const res = await axios.get(
          `${BASE_URL}/api/users/${userId}/posts`,
          headersConfig(token)
        );
        console.log(res.data.data);
        posts.value = res.data.data;
      } finally {
        isLoading.value = false;
      }
    }

    return {
      isLoggedIn,
      user,
      access_token,
      validationErrors,
      posts,
      isLoading,
      setIsloggedIn,
      setUser,
      setToken,
      logout,
      fetchPostsByUser,
    };
  },
  {
    persist: true,
  }
);
