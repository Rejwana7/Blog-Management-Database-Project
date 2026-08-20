import User from "./user.js";
import Blog from "./blog.js";

User.hasMany(Blog, {
    foreignKey: "userId",
    onDelete: "CASCADE"
});

Blog.belongsTo(User, {
    foreignKey: "userId"
});

export { User, Blog };