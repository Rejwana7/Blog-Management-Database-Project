import sequelize, { initDB, closeDB } from "./config/db.js";
import readline from "readline";

import { UserRegistration, loginUser} from "./services/userservice.js";

import { createBlog, userBlogs, getBlogById,searchBlog, hasBlogs, updateBlog, deleteBlog, allBlog} from "./services/blogservice.js";

import { allUsers, allUsersBlog, adminSearchBlog, adminUpdateUser, adminDeleteUser, adminDeleteBlog} from "./services/adminservice.js";
import "./models/associations.js";

// READLINE SETUP
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


function ask(question) {
    return new Promise((resolve) => {
        rl.question(question, (answer) => {
            resolve(answer.trim());
        });
    });
}
// MAIN MENU
async function mainMenu() {

    while (true) {

         console.log("BLOG MANAGEMENT");
        
        console.log("1. View All Blogs");
        console.log("2. Login");
        console.log("3. Register");
        console.log("4. Exit");

        const choice = await ask("Choose an option: ");
        if (choice === "1") {
          await allBlog();
        }

        else if (choice === "2") {
          await login();
          }

        else if (choice === "3") {
           await register();
          }

        else if (choice === "4") {
          console.log("Exit");
           break;
          }
          else {
          console.log("Invalid option");

        }
    }
}



// REGISTER

async function register() {

    console.log("\nREGISTER");

    const firstname = await ask("First name: ");

    const lastname = await ask("Last name: ");

    const email = await ask("Email: ");

    const password = await ask("Password: ");


    await UserRegistration( firstname,lastname, email,password);
}
// LOGIN


async function login() {

    console.log("\nLOGIN");

    const email = await ask("Email: ");

    const password = await ask("Password: ");


    const user = await loginUser( email, password );
     if (!user) {
        return;
    }
  //   console.log("Logged in user:", user);
  //  console.log("Role:", user.role);
    console.log( `Welcome ${user.firstname}!`);
   // Check role

    if (user.role?.toLowerCase() === "admin")  {
       await adminMenu();
 }
   else {
     await userMenu(user);
      }
}


// USER MENU
async function userMenu(user) {

    while (true) {

        console.log("\nUSER MENU");
        console.log("1. View Your Blogs");
        console.log("2. Search Blog by ID/Title");
        console.log("3. Create Blog");
        console.log("4. Update Blog");
        console.log("5. Delete Blog");
        console.log("6. Logout");


        const choice = await ask("Choose an option: ");


        // View Your Blogs

        if (choice === "1") {
           await userBlogs(user.id);
           }
         // Search Blog

        else if (choice === "2") {

            // const query = await ask(
            //     "Enter Blog ID or Title: ");
            //   await searchBlog(query);
            //  }
           const hasBlog = await hasBlogs();

      if (!hasBlog) {
        console.log("No blogs are available to search.");
        continue;
    }

    const query = await ask("Enter Blog ID or Title: ");

    await searchBlog(query);
}

        // Create Blog

        else if (choice === "3") {

            const blogTitle = await ask(
                "Blog title: "
            );

            const blog = await ask(
                "Blog content: "
            );

            const category = await ask(
                "Category: "
            );


            await createBlog(user.id, blogTitle, blog, category );

        }
          // Update Blog

        // else if (choice === "4") {

        //     const blogId = await ask( "Enter Blog ID:" );

        //     const blogTitle = await ask( "New Blog Title: " );

        //     const blog = await ask("New Blog Content: ");

        //     const category = await ask( "New Category: " );


        //     await updateBlog(Number(blogId),
        //         user.id,
        //         {
        //             blogTitle,
        //             blog,
        //             category
        //         }
        //     );

        // }


        else if (choice === "4") {

    const blogId = await ask("Enter Blog ID: ");

    const blog = await getBlogById(Number(blogId));

    if (!blog) {
        console.log("Blog not found or you are not the owner");
        continue;
    }

    console.log("\nLeave blank to keep the existing value.");

    const blogTitle = await ask(
        `New Blog Title [${blog.blogTitle}]: `
    );

    const blogContent = await ask(
        `New Blog Content [${blog.blog}]: `
    );

    const category = await ask(
        `New Category [${blog.category}]: `
    );

    await updateBlog(
        Number(blogId),
        user.id,
        {
            blogTitle: blogTitle || blog.blogTitle,
            blog: blogContent || blog.blog,
            category: category || blog.category
        }
    );
}
      // Delete Blog

        else if (choice === "5") {

            const blogId = await ask("Enter Blog ID: ");


            await deleteBlog(
                Number(blogId),
                user.id
            );

        }
// Logout

        else if (choice === "6") {
         console.log("Logged out");
          break;

        }
        else {
        console.log("Invalid option");

        }
    }
}



// ADMIN MENU


async function adminMenu() {

    while (true) {

        
        console.log("ADMIN MENU");
        

        console.log("1. View All Users");
        console.log("2. View All Blogs");
        console.log("3. Search Blog by ID/Title");
        console.log("4. Update User");
        console.log("5. Delete User");
        console.log("6. Delete Blog");
        console.log("7. Logout");


        const choice = await ask(  "Choose an option: " );


        // View All Users

        if (choice === "1") {
            await allUsers();

        }
         // View All Blogs

        else if (choice === "2") {
            await allUsersBlog();
            }
// Search Blog

        else if (choice === "3") {

            const query = await ask( "Enter Blog ID or Title: " );

            await adminSearchBlog(query);

        }


        // Update User

        else if (choice === "4") {

            const userId = await ask( "Enter User ID: ");

            console.log("\n1. Activate User");
            console.log("2. Deactivate User");

            const statusChoice = await ask( "Choose: ");


            if (statusChoice === "1") {

                await adminUpdateUser(
                    Number(userId),
                    {
                        isActive: true
                    }
                );

            }

            else if (statusChoice === "2") {

                await adminUpdateUser(
                    Number(userId),
                    {
                        isActive: false
                    }
                );

            }

            else {

                console.log("Invalid option");

            }
        }


        // Delete User

        else if (choice === "5") {

            const userId = await ask(
                "Enter User ID: "
            );


            await adminDeleteUser(
                Number(userId)
            );

        }


        // Delete Blog

        else if (choice === "6") {

            const blogId = await ask(
                "Enter Blog ID: "
            );


            await adminDeleteBlog(
                Number(blogId)
            );

        }


        // Logout

        else if (choice === "7") {

            console.log("Admin logged out");

            break;

        }


        else {

            console.log("Invalid option");

        }
    }
}



// ==============================
// START APPLICATION
// ==============================

async function start() {
try {

        // Connect to database
        await initDB();

        // Create tables if they don't exist
        await sequelize.sync();

        console.log( "Models synced successfully." );

        // Start menu
         await mainMenu();

    }

    catch (err) {

        console.error( "Unable to start the app:", err );

    }

    finally {

        await closeDB();

        rl.close();

    }

    }


start();






