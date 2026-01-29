"use client"
import { useState } from "react";
import Image from "next/image";
import { X, Calendar, Clock, User, ArrowRight } from 'lucide-react';

interface NewsArticle {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
}

const NewsPage = () => {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  const newsArticles: NewsArticle[] = [
    {
      id: 1,
      title: "What is an Umbrella Payment Solution?",
      excerpt: "An umbrella payment company acts as the employer, managing the freelancer's or contract worker's payments to ensure they remain fully compliant...",
      content: `An umbrella payment company acts as the employer, managing the freelancer's or contract worker's payments to ensure they remain fully compliant, while helping them to pay less tax and national insurance. The payroll company is responsible for paying the worker and submitting Taxes on their behalf.

Key features include:
- Full PAYE compliance
- Automatic tax calculations
- National Insurance management
- HMRC reporting
- Weekly/Monthly payslips
- Employment benefits

This solution is particularly beneficial for contractors who work under supervision, direction, or control (SDC) and need a compliant payroll solution without the administrative burden of running their own limited company.

Benefits for Contractors:
• Simplified tax compliance
• Professional payroll management
• Employment rights protection
• Reduced administrative burden
• Expert support and guidance`,
      image: "/news1.png",
      category: "Umbrella Services",
      author: "John Smith",
      date: "Nov 15, 2024",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "What are the Benefits to the Contractor?",
      excerpt: "The umbrella company takes over all the administrative tasks saving you time and ensuring compliance with HMRC regulations...",
      content: `The umbrella company takes over all the administrative tasks, saving you time and ensuring compliance with HMRC regulations. This allows contractors to focus on their core work while enjoying the benefits of employment.

Key Benefits:
• Time-saving administration
• Professional payroll management
• Employment rights (holiday pay, sick pay)
• Pension contributions
• Professional insurance coverage
• Expert tax advice
• No hidden fees or charges

By joining an umbrella company, contractors can enjoy the flexibility of contracting while benefiting from employment rights and professional support. This makes it an ideal solution for short-term contracts and professionals who prefer not to set up their own limited company.

Additional Advantages:
✓ Reduced paperwork and compliance burden
✓ Access to employment benefits
✓ Professional support network
✓ Peace of mind with compliance
✓ Better work-life balance`,
      image: "/news2.jpg",
      category: "Contractor Benefits",
      author: "Sarah Johnson",
      date: "Nov 10, 2024",
      readTime: "4 min read"
    },
    {
      id: 3,
      title: "Understanding SDC Assessments",
      excerpt: "Learn how Supervision, Direction & Control assessments determine your employment status...",
      content: `SDC (Supervision, Direction & Control) assessments are crucial for determining whether a worker should be classified as employed or self-employed...`,
      image: "/news2.jpg",
      category: "Compliance",
      author: "Michael Brown",
      date: "Nov 5, 2024",
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "Expense Claims Guide",
      excerpt: "Maximize your legitimate expense claims through umbrella companies...",
      content: `Learn how to maximize your legitimate expense claims while staying compliant with HMRC regulations...`,
      image: "/news3.png",
      category: "Payroll",
      author: "Emma Wilson",
      date: "Nov 1, 2024",
      readTime: "7 min read"
    },
    {
      id: 5,
      title: "Umbrella vs Limited Company",
      excerpt: "A comprehensive comparison of umbrella companies and limited companies...",
      content: `Detailed comparison between umbrella companies and limited companies for contractors and freelancers...`,
      image: "/news5.png",
      category: "Comparison",
      author: "David Chen",
      date: "Oct 28, 2024",
      readTime: "8 min read"
    },
    {
      id: 6,
      title: "Future of Contractor Payroll",
      excerpt: "Exploring upcoming changes in contractor payroll and compliance...",
      content: `Exploring upcoming changes and trends in contractor payroll and compliance regulations...`,
      image: "/news4.jpg",
      category: "Industry Trends",
      author: "Lisa Taylor",
      date: "Oct 25, 2024",
      readTime: "5 min read"
    }
  ];

  const openPopup = (article: NewsArticle) => {
    setSelectedArticle(article);
  };

  const closePopup = () => {
    setSelectedArticle(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">News & Articles</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Latest updates and insights on umbrella services and contractor solutions
          </p>
        </div>

        {/* News Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsArticles.map((article) => (
            <div
              key={article.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-gray-200"
            >
              {/* Article Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full">
                    {article.category}
                  </span>
                </div>
              </div>

              {/* Article Content */}
              <div className="p-6">
                {/* Meta Info */}
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{article.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {article.excerpt}
                </p>

                {/* Author */}
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                  <User className="w-4 h-4" />
                  <span>{article.author}</span>
                </div>

                {/* Read More Button */}
                <button
                  onClick={() => openPopup(article)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors duration-300 flex items-center justify-center gap-2"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popup Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl">
            {/* Popup Header */}
            <div className="relative h-64">
              <Image
                src={selectedArticle.image}
                alt={selectedArticle.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-blue-600 text-white text-sm font-bold rounded-full">
                  {selectedArticle.category}
                </span>
              </div>
              
              <button
                onClick={closePopup}
                className="absolute top-4 right-4 bg-white/90 hover:bg-white p-2 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-gray-700" />
              </button>
            </div>

            {/* Popup Content */}
            <div className="p-8 overflow-y-auto max-h-[60vh]">
              {/* Meta Info */}
              <div className="flex items-center gap-6 text-gray-600 mb-6">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  <span>{selectedArticle.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <span>{selectedArticle.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>{selectedArticle.readTime}</span>
                </div>
              </div>

              {/* Title */}
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {selectedArticle.title}
              </h2>

              {/* Content */}
              <div className="prose prose-lg max-w-none text-gray-700">
                {selectedArticle.content.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Popup Footer */}
            <div className="border-t border-gray-200 p-6">
              <button
                onClick={closePopup}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-lg font-medium transition-colors duration-300"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsPage;