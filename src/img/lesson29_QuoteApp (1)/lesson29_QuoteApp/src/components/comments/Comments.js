import { Link } from "react-router-dom";
import classes from "./Comments.module.css";
import NewCommentForm from './NewCommentForm'


const Comments = () => {
  return (
    <section className={classes.comments}>
      <h2>User Comments</h2>
      {/* <button className="btn">Add a Comment</button> */}
      <NewCommentForm/>
    </section>
  );
};

export default Comments;
