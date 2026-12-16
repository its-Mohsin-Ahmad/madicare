import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, User, Calendar, Clock } from 'lucide-react';
import { BLOG_POSTS } from '../../data/blog';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';

export const BlogDetailsPage: React.FC = () => {
  const { id } = useParams();
  const post = BLOG_POSTS.find((p) => p.id === id) || BLOG_POSTS[0];
  const related = BLOG_POSTS.filter((p) => p.id !== post.id);

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
      <Link to="/blog">
        <Button size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
          Back to Blog
        </Button>
      </Link>

      <Card padding="none" className="overflow-hidden">
        <img src={post.image} alt={post.title} className="w-full h-72 object-cover" />
        <div className="p-6 sm:p-10 space-y-6">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#DDF2FF] text-[#0756A6]">
            {post.category}
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold text-[#07182D]">{post.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#52657A] pb-4 border-b border-[#DCE6F0]">
            <span className="inline-flex items-center gap-1"><User className="w-3.5 h-3.5" /> {post.author}</span>
            <span className="inline-flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
            <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
          </div>
          <div className="space-y-4 text-sm sm:text-base text-[#14213D] leading-relaxed">
            {post.content.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>
      </Card>

      <div>
        <h2 className="text-xl font-bold text-[#07182D] mb-4">Related Articles</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {related.map((r) => (
            <Card key={r.id} hover>
              <h3 className="font-bold text-[#07182D]">{r.title}</h3>
              <p className="text-xs text-[#52657A] mt-1 mb-3">{r.date} • {r.readTime}</p>
              <Link to={`/blog/${r.id}`}>
                <Button size="sm">Read Article</Button>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
