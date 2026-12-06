
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchPosts } from "../redux/actions/postActions";

function Home() {
  const dispatch = useDispatch();
  const { posts, loading, error } = useSelector((state) => state);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  if (loading) {
    return <h2>Loading posts...</h2>;
  }

  if (error) {
    return <h2>Error: {error}</h2>;
  }

  return (
    <div className="home-container">
      <h1>Social Media Posts</h1>

      <div className="posts-grid">
        {posts.map((post) => (
          <div className="post-card" key={post.id}>
            <img src={post.imgSrc} alt="Post" />

            <h2>
              {post.title.length > 35
                ? `${post.title.slice(0, 35)}...`
                : post.title}
            </h2>

            <p>
              {post.body.length > 90
                ? `${post.body.slice(0, 90)}...`
                : post.body}
            </p>

            <Link to={`/item/${post.id}`}>Read More...</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
