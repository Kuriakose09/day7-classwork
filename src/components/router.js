import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import EditPost from "./EditPost";
import CreateBook from "./CreateBook";

const router = createBrowserRouter([
    {path : '/',element:<App/>},
    {path : '/blog/books/:bookid/edit',element:<EditPost/>},
    {path : '/blog/books/create' ,element:<CreateBook/>}
]);

export default router;