import { prisma } from '@/prisma';
import { auth } from '@clerk/nextjs/server';
import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
	const { searchParams } = request.nextUrl;
	const userProfileId = searchParams.get('user') || undefined;
	const page = searchParams.get('cursor');
 const limit = 3;
	const { userId } = await auth();
	if (!userId) return;
	const whereCondition = userProfileId !== 'undefined'
		? { parentPostId: null, userId: userProfileId }
		: {
				parentPostId: null,
				userId: { in: [userId, ...(await prisma.follow.findMany({ where: { followerId: userId }, select: { followingId: true } })).map((follow) => follow.followingId)] }
			};

	const posts = await prisma.post.findMany({
		where: whereCondition,
  take:limit,
  skip: (Number(page) - 1) * limit || 0,
	});
 const totalPosts = await prisma.post.count({ where: whereCondition });
 // console.log({totalPosts, page,limit})
 const hasMore = (Number(page) * limit) < totalPosts;
	return Response.json({posts, hasMore});
}
