import React from "react";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { Link } from "react-router-dom";

export const posts = [
  {
    id: "why-music-matters",
    category: "MUSIC",
    title: "Why Music Is Part of My Everyday Life",
    date: "August 10, 2026",
    time: "4 min read",
    description: "Music has always been one of those simple things that can completely change the feeling of a day. I can listen to something while studying, relaxing, travelling, or just doing nothing.",
    content: [
      "Music has always been one of those simple things that can completely change the feeling of a day. I can listen to something while studying, relaxing, travelling, or just doing nothing.",
      "What I like most is how different songs fit different moments. Sometimes I want something energetic, while other times I just want a quiet playlist in the background. There is no complicated reason behind it — I just enjoy how music becomes part of everyday life.",
      "For me, listening is also a way to discover new artists and sounds. Every new song feels like finding another little piece of a huge world."
    ]
  },
  {
    id: "gaming-after-school",
    category: "GAMING",
    title: "Gaming After a Long Day at School",
    date: "August 5, 2026",
    time: "3 min read",
    description: "After a long school day, gaming can be a fun way to take a break. It gives me something different to focus on and, depending on the game, a chance to compete, explore, or simply have fun.",
    content: [
      "After a long school day, gaming can be a fun way to take a break. It gives me something different to focus on and, depending on the game, a chance to compete, explore, or just have fun.",
      "I also like the social side of gaming. Playing with friends can turn an ordinary evening into something memorable, especially when everyone is laughing at the same ridiculous moment.",
      "Of course, school and responsibilities come first. Gaming is simply one of the hobbies I enjoy when I have free time."
    ]
  },
  {
    id: "small-things",
    category: "LIFE",
    title: "The Small Things I Enjoy",
    date: "July 28, 2026",
    time: "3 min read",
    description: "A lot of my favorite moments are actually pretty ordinary. Listening to a good song, discovering a new food, playing a game, watching the sky change, or having a good conversation can be enough to make a day better.",
    content: [
      "A lot of my favorite moments are actually pretty ordinary. Listening to a good song, discovering a new food, playing a game, watching the sky change, or having a good conversation can be enough to make a day better.",
      "I think it is easy to focus only on big achievements and forget that everyday experiences matter too. This blog is partly a way for me to notice and remember those little things.",
      "There is something nice about keeping life simple sometimes. Not every moment needs to become a story, but some are worth writing down."
    ]
  }
];

function Blog({ preview = false }) {
  const shownPosts = preview ? posts : posts;

  return (
    <section className={`section page-section ${preview ? "" : "inner-page"}`} id="blog">
      <div className="container">
        <div className="section-heading">
          <span className="section-number">02</span>
          <div>
            <div className="eyebrow">LATEST STORIES</div>
            <h2>From the blog</h2>
          </div>
        </div>

        <div className="blog-grid">
          {shownPosts.map((post, index) => (
            <Link to={`/blog/${post.id}`} className="blog-card" key={post.id}>
              <div className="card-top">
                <span className="category">{post.category}</span>
                <span className="post-number">0{index + 1}</span>
              </div>
              <div>
                <h3>{post.title}</h3>
                <p>{post.description}</p>
              </div>
              <div className="card-bottom">
                <span>{post.date}</span>
                <span className="read-time"><Clock3 size={15} /> {post.time}</span>
                <ArrowUpRight className="card-arrow" size={20} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Blog;