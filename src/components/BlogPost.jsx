import React from "react";
import { ArrowLeft, Clock3 } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { posts } from "./Blog";

function BlogPost() {
  const { id } = useParams();
  const post = posts.find((item) => item.id === id);

  if (!post) {
    return (
      <section className="article-page page-section">
        <div className="container article-container">
          <Link className="back-link" to="/blog"><ArrowLeft size={17} /> Back to Blog</Link>
          <div className="not-found">
            <span className="eyebrow">404</span>
            <h1>Post not found.</h1>
            <Link className="button button-primary" to="/blog">Back to Blog</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <article className="article-page page-section">
      <div className="container article-container">
        <Link className="back-link" to="/blog"><ArrowLeft size={17} /> Back to Blog</Link>
        <header className="article-header">
          <span className="category">{post.category}</span>
          <h1>{post.title}</h1>
          <div className="article-meta">
            <span>{post.date}</span>
            <span><Clock3 size={16} /> {post.time}</span>
          </div>
        </header>
        <div className="article-content">
          {post.content.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
      </div>
    </article>
  );
}

export default BlogPost;