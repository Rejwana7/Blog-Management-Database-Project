import Blog from "../models/blog.js";
import User from "../models/user.js";
import "../models/associations.js";
import { Op } from "sequelize";

export async function createBlog(userId, blogTitle, blog, category) {
if (!blogTitle?.trim()) {
        console.log("Blog title is required");
        return null;
    }

    if (!blog?.trim()) {
        console.log("Blog content is required");
        return null;
    }

    if (!category?.trim()) {
        console.log("Category is required");
        return null;
    }


  const newBlog = await Blog.create({ userId, blogTitle, blog,  category});


    console.log("Blog created successfully");

    return newBlog;
}


// VIEW YOUR BLOGS


export async function userBlogs(userId) {
     const blogs = await Blog.findAll({where: {userId}});

    if (blogs.length === 0) {
        console.log("No blogs are found");
        return [];
    }
   console.log( "Your Blogs:",  JSON.stringify(blogs, null, 2));
   return blogs;
}

// VIEW ALL BLOGS
// Reader can use this
export async function allBlog() {

    const blogs = await Blog.findAll({
        include: [
            {
                model: User,
                attributes: ["firstname", "lastname"]
            }
        ],
        order: [["createAt", "DESC"]]
    });

    console.log("\nAll Blogs");

    if (blogs.length === 0) {
        console.log("No blogs are found");
        return;
    }

    blogs.forEach((b) => {

        const author = b.User ? `${b.User.firstname} ${b.User.lastname}` : "Unknown";

        console.log(
            `\nID: ${b.id} | Title: ${b.blogTitle} | Content: ${b.blog} | Category: ${b.category || "N/A"} | By: ${author} | Created At: ${b.createAt} | Updated At: ${b.updateAt}`
        );

    });
}


// SEARCH BLOG BY ID / TITLE


export async function searchBlog(query) {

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


    const blogs = await Blog.findAll({where});


    if (blogs.length === 0) {
        console.log("No matching blog found");
        return [];
    }

        console.log(
        `Search results for "${query}":`,
        JSON.stringify(blogs, null, 2)
    );


    return blogs;
}


export async function hasBlogs() {
    const count = await Blog.count();
    return count > 0;
}
// UPDATE OWN BLOG


export async function updateBlog(blogId, userId, blogobj) {

    const [affectedRows] = await Blog.update( blogobj,
        {
            where: {
                id: blogId,
            // Blog must belong to current user
           userId: userId
            }
        }
    );

    if (affectedRows === 0) {

        console.log( "No blog found or you are not the owner");

        return null;
    }


    const updatedBlog = await Blog.findByPk(blogId);


    console.log("Blog updated successfully");

    console.log(  "Updated Blog:", JSON.stringify(updatedBlog, null, 2) );

     return updatedBlog;
}


export async function getBlogById(blogId) {

    const blog = await Blog.findByPk(blogId);

    return blog;
}
// DELETE OWN BLOG


export async function deleteBlog( blogId, userId) {

    const affectedRows = await Blog.destroy({
        where: {
            id: blogId,

            // Only owner can delete
            userId: userId
        }
    });


    if (affectedRows === 0) {

        console.log(
            "No blog found or you are not the owner"
        );

      return false;
    }


    console.log("Blog deleted successfully");

    return true;
}

  