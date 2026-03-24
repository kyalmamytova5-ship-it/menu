import classes from "./Comments.module.css";


const Comments = () => {
  return (
    <section className={classes.comments}>
      <h2>User Comments</h2>
      <button className="btn">Add a Comment</button>
    </section>
  );
};

export default Comments;
