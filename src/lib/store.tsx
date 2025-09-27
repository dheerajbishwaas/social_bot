"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { Post } from './types';
import { mockPosts } from './mock-data';

interface PostsContextType {
  posts: Post[];
  addPost: (post: Post) => void;
  updatePost: (updatedPost: Post) => void;
  deletePost: (postId: string) => void;
}

const PostsContext = createContext<PostsContextType | undefined>(undefined);

export const PostsProvider = ({ children }: { children: ReactNode }) => {
  const [posts, setPosts] = useState<Post[]>(mockPosts);

  const addPost = (post: Post) => {
    setPosts(prevPosts => [...prevPosts, post]);
  };

  const updatePost = (updatedPost: Post) => {
    setPosts(prevPosts => prevPosts.map(post => (post.id === updatedPost.id ? updatedPost : post)));
  };

  const deletePost = (postId: string) => {
    setPosts(prevPosts => prevPosts.filter(post => post.id !== postId));
  };

  return (
    <PostsContext.Provider value={{ posts, addPost, updatePost, deletePost }}>
      {children}
    </PostsContext.Provider>
  );
};

export const usePosts = () => {
  const context = useContext(PostsContext);
  if (context === undefined) {
    throw new Error('usePosts must be used within a PostsProvider');
  }
  return context;
};
