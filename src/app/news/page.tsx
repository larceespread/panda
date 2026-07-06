// app/news/page.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Calendar,
  Share2,
  ExternalLink,
  Facebook,
  Grid3x3,
  List,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const NewsPage = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage] = useState(6);

  // Facebook posts data
  const facebookPosts = [
    {
      id: 1,
      type: "post",
      embedUrl:
        "https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpandaconstructionessentials%2Fposts%2Fpfbid0v5mtSH63Dm8niBysPBMCRYbREngHqYdURMQJKpr3t3wQi7GcUKfuHrFv71X99fSfl&show_text=true&width=500",
      width: 500,
      height: 706,
      date: "2024-12-15",
      title: "Construction Update",
    },
    {
      id: 2,
      type: "post",
      embedUrl:
        "https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpandaconstructionessentials%2Fposts%2Fpfbid0c2tNsWCTsKsVv2hhCBSjLNjsk3LyfHywj5yq1RuRZmpLC34TvhKaCEdgd8okENWbl&show_text=true&width=500",
      width: 500,
      height: 692,
      date: "2024-12-10",
      title: "New Product Launch",
    },
    {
      id: 3,
      type: "post",
      embedUrl:
        "https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpandaconstructionessentials%2Fposts%2Fpfbid0h7kgShyxTziXsow4anWe65oKczKavvnBxyRVvrzYuZkkA9h8paYDaYpsXDFVjFsul&show_text=true&width=500",
      width: 500,
      height: 692,
      date: "2024-12-05",
      title: "Project Showcase",
    },
    {
      id: 4,
      type: "post",
      embedUrl:
        "https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpandaconstructionessentials%2Fposts%2Fpfbid0kCe5UgEo8tzWuyFppgzjf21kNBbsvdjuwmgNqPyrjkegKJdFYGPha6gdCLLcizt4l&show_text=true&width=500",
      width: 500,
      height: 250,
      date: "2024-11-28",
      title: "Special Announcement",
    },
    {
      id: 5,
      type: "post",
      embedUrl:
        "https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpandaconstructionessentials%2Fposts%2Fpfbid02xB5p4u9BiJYZdm4aHvnngqN95u4LgxVskmrTZMe5BqBtjsMjcPJDJJmzPDoXW7vl&show_text=true&width=500",
      width: 500,
      height: 698,
      date: "2024-11-20",
      title: "Team Spotlight",
    },
    {
      id: 6,
      type: "video",
      embedUrl:
        "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1562747921945244%2F&show_text=true&width=381&t=0",
      width: 381,
      height: 591,
      date: "2024-11-15",
      title: "Construction Process",
    },
    {
      id: 7,
      type: "post",
      embedUrl:
        "https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpandaconstructionessentials%2Fposts%2Fpfbid02cehvxkrNwav3QWKMPuHmMLoajYUmfm1gxUnjY5FSEbdjVPnYsNvPJoQ15k8sncPTl&show_text=true&width=500",
      width: 500,
      height: 712,
      date: "2024-11-10",
      title: "Industry News",
    },
    {
      id: 8,
      type: "video",
      embedUrl:
        "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F4589109811412887%2F&show_text=true&width=381&t=0",
      width: 381,
      height: 591,
      date: "2024-11-05",
      title: "Product Demo",
    },
    {
      id: 9,
      type: "post",
      embedUrl:
        "https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpandaconstructionessentials%2Fposts%2Fpfbid0Yd7AcUNcbHjGUZxTPehdWQUgUS92pkCbYPNQF5L4ANkyM4YpmSqTj82rinmBeBF2l&show_text=true&width=500",
      width: 500,
      height: 767,
      date: "2024-10-28",
      title: "Client Testimonial",
    },
  ];

  // Sort posts by date (newest first)
  const sortedPosts = [...facebookPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  // Pagination
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = sortedPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(sortedPosts.length / postsPerPage);

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="container-custom">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
            Latest News & Updates
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Stay up to date with the latest news, projects, and announcements
            from Panda Construction Essentials
          </p>
          <div className="mt-4 flex items-center justify-center gap-2 text-primary">
            <Facebook size={20} />
            <span>Follow us on Facebook for real-time updates</span>
          </div>
        </div>

        {/* View Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
          <div className="flex items-center gap-2 bg-white rounded-lg shadow-sm p-1">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-md transition-colors ${
                viewMode === "grid"
                  ? "bg-primary text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
              aria-label="Grid view"
            >
              <Grid3x3 size={20} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-md transition-colors ${
                viewMode === "list"
                  ? "bg-primary text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
              aria-label="List view"
            >
              <List size={20} />
            </button>
          </div>

          <div className="text-sm text-gray-500">
            Showing {indexOfFirstPost + 1} -{" "}
            {Math.min(indexOfLastPost, sortedPosts.length)} of{" "}
            {sortedPosts.length} posts
          </div>
        </div>

        {/* Posts Grid */}
        <div
          className={`
          ${
            viewMode === "grid"
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              : "flex flex-col gap-6"
          }
        `}
        >
          {currentPosts.map((post) => (
            <div
              key={post.id}
              className={`
                bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300
                ${viewMode === "list" ? "flex flex-col md:flex-row" : ""}
              `}
            >
              {/* Post Badge */}
              <div className="relative">
                <div className="absolute top-4 left-4 z-10 flex gap-2">
                  <span
                    className={`
                    px-3 py-1 rounded-full text-xs font-semibold uppercase
                    ${
                      post.type === "video"
                        ? "bg-red-500 text-white"
                        : "bg-primary text-white"
                    }
                  `}
                  >
                    {post.type === "video" ? "🎬 Video" : "📰 Post"}
                  </span>
                </div>

                {/* Facebook Embed */}
                <div
                  className={`
                  w-full overflow-hidden
                  ${viewMode === "list" ? "md:w-1/3 flex-shrink-0" : ""}
                `}
                >
                  <div
                    className="relative"
                    style={{
                      paddingBottom: `${(post.height / post.width) * 100}%`,
                    }}
                  >
                    <iframe
                      src={post.embedUrl}
                      width={post.width}
                      height={post.height}
                      className="absolute inset-0 w-full h-full"
                      style={{ border: "none", overflow: "hidden" }}
                      scrolling="no"
                      frameBorder="0"
                      allowFullScreen
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      title={`Facebook ${post.type} ${post.id}`}
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              {/* Post Info */}
              <div
                className={`
                p-4
                ${viewMode === "list" ? "md:w-2/3 md:flex md:flex-col md:justify-center" : ""}
              `}
              >
                <h3 className="text-lg font-semibold text-secondary mb-2 line-clamp-2">
                  {post.title}
                </h3>
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar size={16} />
                    {formatDate(post.date)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Facebook size={16} className="text-primary" />
                    Facebook
                  </span>
                </div>
                <div className="flex gap-2">
                  <a
                    href={post.embedUrl.split("href=")[1]?.split("&")[0] || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-primary hover:text-primary-dark transition-colors text-sm font-medium"
                  >
                    <ExternalLink size={16} />
                    View on Facebook
                  </a>
                  <button
                    onClick={() => {
                      if (navigator.share) {
                        navigator.share({
                          title: post.title,
                          text: `Check out this post from Panda Construction Essentials!`,
                          url:
                            post.embedUrl.split("href=")[1]?.split("&")[0] ||
                            window.location.href,
                        });
                      }
                    }}
                    className="inline-flex items-center gap-1 text-gray-500 hover:text-primary transition-colors text-sm font-medium"
                  >
                    <Share2 size={16} />
                    Share
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-12">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className={`
                p-2 rounded-lg border transition-colors
                ${
                  currentPage === 1
                    ? "border-gray-200 text-gray-400 cursor-not-allowed"
                    : "border-gray-300 text-secondary hover:bg-primary hover:text-white hover:border-primary"
                }
              `}
            >
              <ChevronLeft size={20} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`
                  w-10 h-10 rounded-lg border transition-colors font-medium
                  ${
                    currentPage === page
                      ? "bg-primary text-white border-primary"
                      : "border-gray-300 text-secondary hover:bg-gray-50"
                  }
                `}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className={`
                p-2 rounded-lg border transition-colors
                ${
                  currentPage === totalPages
                    ? "border-gray-200 text-gray-400 cursor-not-allowed"
                    : "border-gray-300 text-secondary hover:bg-primary hover:text-white hover:border-primary"
                }
              `}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-secondary mb-3">
            Stay Connected with Us
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Follow our Facebook page for the latest updates, project highlights,
            and industry insights from Panda Construction Essentials.
          </p>
          <a
            href="https://www.facebook.com/pandaconstructionessentials"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2"
          >
            <Facebook size={20} />
            Visit Our Facebook Page
          </a>
        </div>
      </div>
    </div>
  );
};

export default NewsPage;
