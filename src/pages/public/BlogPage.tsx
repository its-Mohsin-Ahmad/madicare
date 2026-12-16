import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, User, Calendar, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../../data/blog';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { SearchBar } from '../../components/common/Misc';

export const BlogPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];
  const featured = BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];

  const filtered = BLOG_POSTS.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || p.category === category;
    return matchSearch && matchCat;
  });

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#07182D]">Health &amp; Technology Blog</h1>
          <p className="text-sm text-[#52657A] mt-1">
            Insights from MediCare HMS clinicians and healthcare technologists.
          </p>
        </div>
        <SearchBar value={search} onChange={setSearch} placeholder="Search articles..." className="w-full md:w-72" />
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <Button
            key={cat}
            size="sm"
            onClick={() => setCategory(cat)}
            className={category === cat ? 'ring-2 ring-[#07182D] ring-offset-1' : 'opacity-80'}
          >
            {cat}
          </Button>
        ))}
      </div>

      {/* Featured Article */}
      <Card padding="none" className="overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        <img src={featured.image} alt={featured.title} className="w-full h-64 lg:h-full object-cover" />
        <div className="p-8 flex flex-col justify-center space-y-4">
          <span className="inline-block w-fit px-3 py-1 rounded-full text-xs font-bold bg-[#DDF2FF] text-[#0756A6]">
            Featured • {featured.category}
          </span>
          <h2 className="text-2xl font-bold text-[#07182D]">{featured.title}</h2>
          <p className="text-sm text-[#52657A] leading-relaxed">{featured.excerpt}</p>
          <div className="flex items-center gap-4 text-xs text-[#52657A]">
            <span className="inline-flex items-center gap-1"><User className="w-3.5 h-3.5" /> {featured.author}</span>
            <span className="inline-flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {featured.date}</span>
            <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {featured.readTime}</span>
          </div>
          <div>
            <Link to={`/blog/${featured.id}`}>
              <Button rightIcon={<ArrowRight className="w-4 h-4" />}>Read Article</Button>
            </Link>
          </div>
        </div>
      </Card>

      {/* Latest Articles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map((post) => (
          <Card key={post.id} padding="none" hover className="overflow-hidden flex flex-col">
            <img src={post.image} alt={post.title} className="w-full h-44 object-cover" />
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-xs font-bold text-[#0756A6]">{post.category}</span>
                <h3 className="text-lg font-bold text-[#07182D] mt-1">{post.title}</h3>
                <p className="text-xs text-[#52657A] mt-2 line-clamp-2">{post.excerpt}</p>
              </div>
              <div className="pt-3 border-t border-[#DCE6F0] flex items-center justify-between">
                <span className="text-xs text-[#52657A]">{post.readTime}</span>
                <Link to={`/blog/${post.id}`}>
                  <Button size="sm">Read More</Button>
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
