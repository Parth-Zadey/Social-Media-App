
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { fetchPosts } from "../redux/actions/postActions";

function Detail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { posts, loading, error } = useSelector((state) => state);

  useEffect(() => {
    if (posts.length === 0) {
      dispatch(fetchPosts());
    }
  }, [dispatch, posts.length]);

  const post = posts.find((item) => item.id === Number(id));

  if (loading) {
    return <h2>Loading post...</h2>;
  }

  if (error) {
    return <h2>Error: {error}</h2>;
  }

  if (!post) {
    return <h2>Post not found.</h2>;
  }

  return (
    <div className="detail-container">
      <Link to="/">← Back to Home</Link>

      <div className="detail-card">
        <img src={post.imgSrc} alt="Post" />
        <h1>{post.title}</h1>
        <p>{post.body}</p>
        <h3>User ID: {post.userId}</h3>
      </div>
    </div>
  );
}

export default Detail;
