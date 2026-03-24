import "dotenv/config";
import { prisma } from "../src/prisma";

export async function main() {
  // 🔹 1. Create Users
  const users = [];

  for (let i = 1; i <= 5; i++) {
    const user = await prisma.user.create({
      data: {
        id: i.toString(),
        email: `user${i}@test.com`,
        username: `user${i}`,
        displayName: `User ${i}`,
        bio: `I am user ${i}`,
      },
    });
    users.push(user);
  }

  console.log("✅ Users created");

  // 🔹 2. Create Posts
  const posts = [];

  for (let i = 0; i < users.length; i++) {
    const post = await prisma.post.create({
      data: {
        description: `Post by ${users[i].username}`,
        content: `Hello from ${users[i].username}`,
        userId: users[i].id,
      },
    });
    posts.push(post);
  }

  console.log("✅ Posts created");

  // 🔹 3. Create Follows (chain + cross follow)
  for (let i = 0; i < users.length; i++) {
    const current = users[i];
    const next = users[(i + 1) % users.length];

    await prisma.follow.create({
      data: {
        followerId: current.id,
        followingId: next.id,
      },
    });
  }

  console.log("✅ Follows created");

  // 🔹 4. Likes (each user likes next user's post)
  for (let i = 0; i < users.length; i++) {
    const user = users[i];
    const post = posts[(i + 1) % posts.length];

    await prisma.like.create({
      data: {
        userId: user.id,
        postId: post.id,
      },
    });
  }

  console.log("✅ Likes created");

  // 🔹 5. Comments (user comments on another post)
  for (let i = 0; i < users.length; i++) {
    const user = users[i];
    const parentPost = posts[(i + 2) % posts.length];

    await prisma.post.create({
      data: {
        description: `Comment by ${user.username}`,
        content: "Nice post!",
        userId: user.id,
        parentPostId: parentPost.id,
      },
    });
  }

  console.log("✅ Comments created");

  // 🔹 6. Reposts
  for (let i = 0; i < users.length; i++) {
    const user = users[i];
    const originalPost = posts[(i + 3) % posts.length];

    await prisma.post.create({
      data: {
        description: `Repost by ${user.username}`,
        userId: user.id,
        rePostId: originalPost.id,
      },
    });
  }

  console.log("✅ Reposts created");

  // 🔹 7. Saved Posts
  for (let i = 0; i < users.length; i++) {
    const user = users[i];
    const post = posts[(i + 1) % posts.length];

    await prisma.savedPosts.create({
      data: {
        userId: user.id,
        postId: post.id,
      },
    });
  }

  console.log("✅ Saved posts created");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
    process.exit(1);
  });