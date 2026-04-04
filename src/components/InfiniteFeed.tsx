'use client';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import React from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';

const fetchPosts = async ({pageParam, userProfileId}: {pageParam?: number, userProfileId?: string}) => {
	const res = await fetch(`http://localhost:3000/api/posts?cursor=${pageParam}&user=${userProfileId}`);
	return res.json(); 
};

const InfiniteFeed = ({ userProfileId }: { userProfileId?: string }) => {
	const {data, error, status, hasNextPage, fetchNextPage} = useInfiniteQuery({
		queryKey: ['posts'],
		queryFn: ({pageParam=2})=>fetchPosts({pageParam, userProfileId}),
  initialPageParam:2,
  getNextPageParam: (lastPage, allPages) => lastPage.hasMore? allPages.length + 2: undefined
	});

 if(error) return <div>Error loading posts</div>;
 if(status==='pending') return <div>Loading...</div>;

 console.log({data})
 const allPosts = data?.pages.flatMap(page => page.posts) || [];
 return <InfiniteScroll dataLength={allPosts.length}></InfiniteScroll>;
};

export default InfiniteFeed;
