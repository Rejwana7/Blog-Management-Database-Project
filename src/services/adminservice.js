import User from "../models/user.js";
import Blog from "../models/blog.js";

import { Op } from "sequelize";



// VIEW ALL USERS

export async function allUsers() {

    const users = await User.findAll();


    if (users.length === 0) {
        console.log("No users are found");
        return [];
    }


    console.log(  "All Users:",  JSON.stringify(users, null, 2));


    return users;
}




// VIEW ALL USERS' BLOGS

export async function allUsersBlog() {

    const blogs = await Blog.findAll();


    if (blogs.length === 0) {
        console.log("No blogs are found");
        return [];
    }


    console.log( "All Users Blogs:", JSON.stringify(blogs, null, 2));
    return blogs;
}




// ADMIN SEARCH BLOG

export async function adminSearchBlog(query) {

    const input = String(query ?? "").trim();


    if (!input) {
        console.log("Search query is required");
        return [];
    }


    const isNumericId = /^\d+$/.test(input);


    const where = isNumericId

        ? {
            id: Number(input)
        }

        : {
            blogTitle: {
                [Op.like]: `%${input}%`
            }
        };


    const blogs = await Blog.findAll({ where});


    if (blogs.length === 0) {
        console.log("No matching blog found");
        return [];
    }


    console.log( `Search results for "${query}":`,  JSON.stringify(blogs, null, 2));


    return blogs;
}




// UPDATE USER
// Admin can change isActive / role etc.


export async function adminUpdateUser( userId,userobj) {

    const [affectedRows] = await User.update( userobj,
        {
            where: {
                id: userId
            }
        }
    );


    if (affectedRows === 0) {
        console.log("No user found with the given id");
        return null;
    }


    const updatedUser = await User.findByPk(userId);


    console.log("User is updated");

    console.log( "Updated User:",   JSON.stringify(updatedUser, null, 2));


    return updatedUser;
}




// DELETE ANY USER


export async function adminDeleteUser(userId) {

    const affectedRows = await User.destroy({where: {  id: userId }});


    if (affectedRows === 0) {
        console.log("No user found with the given id");
        return false;
    }


    console.log("User deleted successfully");

    return true;
}




// DELETE ANY BLOG


export async function adminDeleteBlog(blogId) {

    const affectedRows = await Blog.destroy({ where: {  id: blogId }});


    if (affectedRows === 0) {
        console.log("No blog found with the given id");
        return false;
    }


    console.log("Blog deleted successfully");

    return true;
}