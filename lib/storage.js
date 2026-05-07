import AsyncStorage from "@react-native-async-storage/async-storage";

const USERS_KEY = "@pinly_users";
const CURRENT_USER_KEY = "@pinly_current_user";

export async function saveUser(user) {
 try {
  const users = await getUsers();

  const existingUser = users.find((u) => u.email === user.email);
  if (existingUser) {
   return {error: "An account with this email already exists."};
  }

  const newUser = {
   id: Date.now().toString(),
   email: user.email,
   password: user.password,
   username: user.username || user.email.split("@")[0],
   createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));

  await setCurrentUser(newUser);

  return {data: newUser, error: null};
 } catch (error) {
  return {data: null, error: error.message};
 }
}

export async function loginUser(email, password) {
 try {
  const users = await getUsers();
  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
   return {error: "Invalid email or password."};
  }

  await setCurrentUser(user);
  return {data: user, error: null};
 } catch (error) {
  return {data: null, error: error.message};
 }
}

export async function resetPassword(email, newPassword) {
 try {
  const users = await getUsers();
  const userIndex = users.findIndex((u) => u.email === email);

  if (userIndex === -1) {
   return {error: "No account found with this email."};
  }

  users[userIndex].password = newPassword;
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));

  return {data: users[userIndex], error: null};
 } catch (error) {
  return {data: null, error: error.message};
 }
}

export async function logoutUser() {
 try {
  await AsyncStorage.removeItem(CURRENT_USER_KEY);
  return {error: null};
 } catch (error) {
  return {error: error.message};
 }
}

export async function getCurrentUser() {
 try {
  const userJson = await AsyncStorage.getItem(CURRENT_USER_KEY);
  return userJson ? JSON.parse(userJson) : null;
 } catch (error) {
  return null;
 }
}

async function getUsers() {
 try {
  const usersJson = await AsyncStorage.getItem(USERS_KEY);
  return usersJson ? JSON.parse(usersJson) : [];
 } catch (error) {
  return [];
 }
}

async function setCurrentUser(user) {
 const {password, ...safeUser} = user;
 await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
}

const POSTS_KEY = "@pinly_posts";

export async function savePost(post) {
 try {
  const posts = await getPosts();

  const randomLikes = Math.floor(Math.random() * 990) + 10;

  const newPost = {
   id: Date.now().toString(),
   imageUri: post.imageUri,
   title: post.title,
   description: post.description || "",
   boardId: post.boardId,
   username: post.username || "user",
   likes: randomLikes,
   createdAt: new Date().toISOString(),
  };

  posts.unshift(newPost);
  await AsyncStorage.setItem(POSTS_KEY, JSON.stringify(posts));

  return {data: newPost, error: null};
 } catch (error) {
  return {data: null, error: error.message};
 }
}

export async function getPosts() {
 try {
  const postsJson = await AsyncStorage.getItem(POSTS_KEY);
  return postsJson ? JSON.parse(postsJson) : [];
 } catch (error) {
  return [];
 }
}

export async function getPostsByBoard(boardId) {
 try {
  const posts = await getPosts();
  return posts.filter((post) => post.boardId === boardId);
 } catch (error) {
  return [];
 }
}

export async function toggleLikePost(postId) {
 try {
  const posts = await getPosts();
  const postIndex = posts.findIndex((p) => p.id === postId);

  if (postIndex === -1) {
   return {error: "Post not found"};
  }

  posts[postIndex].likes += 1;
  await AsyncStorage.setItem(POSTS_KEY, JSON.stringify(posts));

  return {data: posts[postIndex], error: null};
 } catch (error) {
  return {data: null, error: error.message};
 }
}

export async function deletePost(postId) {
 try {
  const posts = await getPosts();
  const filteredPosts = posts.filter((p) => p.id !== postId);
  await AsyncStorage.setItem(POSTS_KEY, JSON.stringify(filteredPosts));
  return {error: null};
 } catch (error) {
  return {error: error.message};
 }
}
