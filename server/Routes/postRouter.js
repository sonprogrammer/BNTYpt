const express = require('express');
const { createPost, getUserPosts, deletePosts } = require('../Controller/postController');
const { authenticate } = require('../middleware/authenticate');
const postRouter = express.Router();

postRouter.post('/',authenticate, createPost)
postRouter.get('/user',authenticate, getUserPosts)
postRouter.delete('/delete/:photoId',authenticate, deletePosts)

module.exports = postRouter