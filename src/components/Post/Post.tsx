import { Typography } from '@mui/material';
import React from 'react'

interface PostProps {
    post: {
        id: string;
        title: string;
        content: string;
        excerpt: string;
        coverImage: string;
        category: string;
        tags: string[];
        publishedAt: string;
        author: {
            id: string;
            name: string;
            profilePic: string;
            bio: string;
        }
        likes: number;
        commentsCount: number;
    }
}
const Post = ({ post }: PostProps) => {
    return (
        <div>
            <img src={post.author.profilePic} alt={post.author.name} width={50} height={50} />
            <Typography variant="h6">
                {post.author.name}
            </Typography>
            <Typography variant="body2" color="textSecondary" >
                {post.author.bio}
            </Typography>
            <Typography variant="subtitle2" color="textSecondary" >
                {new Date(post.publishedAt).toLocaleDateString()}
            </Typography>
            <Typography variant="h6" >
                {post.title}
            </Typography>
            <Typography variant="body1" >
                {post.excerpt}
            </Typography>
        </div>
    )
}

export default Post
