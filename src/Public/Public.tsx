import React from 'react'
import Post from '../components/Post/Post'
import data from '../mock/mockData.json'

const Public = () => {
  return (
    <>
    {data.posts.map((post)=>(
      <Post key={post.id} post={post} />
    ))}
    </>
  )
}

export default Public
