import React from "react";
import "../styles/TinTuc.css";

const Blog = () => {
  const posts = [
    {
      category: "PHONG CÁCH",
      image: "/assets/news/news1.png",
      title: "XU HƯỚNG SNEAKER CAO CẤP: KHI SỰ TỐI GIẢN LÊN NGÔI",
      date: "05/02/2026",
      author: "Admin Store",
      description: "Năm 2026 chứng kiến bước chuyển mình mạnh mẽ của các dòng giày Luxury Sneaker với thiết kế tối giản nhưng đầy tinh tế. Hãy cùng khám phá những mẫu giày đang làm mưa làm gió...",
    },
    {
      category: "XU HƯỚNG",
      image: "/assets/news/news2.png",
      title: "STREETWEAR 2026: SỰ TRỖI DẬY CỦA CÁC GAM MÀU NỔI BẬT",
      date: "04/02/2026",
      author: "Fashion News",
      description: "Thời trang đường phố đang dần trở nên sôi động hơn bao giờ hết với sự xuất hiện của những đôi sneakers mang màu sắc rực rỡ và kiểu dáng phá cách...",
    },
    {
      category: "REVIEW",
      image: "/assets/news/news3.png",
      title: "REVIEW CHI TIẾT: ĐÔI SNEAKER TRẮNG 'MUST-HAVE' CỦA NĂM",
      date: "03/02/2026",
      author: "Style Guide",
      description: "Một đôi sneaker trắng tinh khôi luôn là món đồ không thể thiếu trong tủ giày của bất kỳ tín đồ thời trang nào. Cùng đánh giá xem liệu đây có phải là sự lựa chọn hoàn hảo...",
    },
    {
      category: "BỘ SƯU TẬP",
      image: "/assets/news/news1.png",
      title: "BỘ SƯU TẬP 'CITY LIGHTS' - TINH TÚY THỜI TRANG ĐÔ THỊ",
      date: "01/02/2026",
      author: "Sneaker News",
      description: "Lấy cảm hứng từ những ánh đèn thành phố về đêm, bộ sưu tập mới nhất hứa hẹn sẽ mang đến hơi thở hiện đại và cá tính cho phong cách của bạn...",
    }
  ];

  const popularPosts = [
    {
      image: "/assets/news/news1.png",
      title: "Top 5 đôi Sneaker bùng nổ nhất năm",
      date: "05/02/2026"
    },
    {
      image: "/assets/news/news2.png",
      title: "Cách phối đồ cực chất với giày màu nổi",
      date: "04/02/2026"
    },
    {
      image: "/assets/news/news3.png",
      title: "Bí quyết giữ giày trắng luôn mới",
      date: "03/02/2026"
    }
  ];


  const categories = [
    { name: "Tin mới nhất", count: 12 },
    { name: "Review Sneaker", count: 25 },
    { name: "Mẹo & Thủ thuật", count: 18 },
    { name: "Xu hướng thời trang", count: 32 },
    { name: "Bộ sưu tập mới", count: 10 }
  ];

  return (
    <div className="blog-page">
      {/* Banner Section */}
      <section
        className="news-banner"
        style={{ backgroundImage: "url('https://bizweb.dktcdn.net/100/493/370/themes/940719/assets/main_blog_breadcrumb_bg.jpg?1713464283843')" }}
      >
        <div className="banner-content">
          <h1 className="banner-title">Tin Tức Sneakers</h1>
          <ul className="news-breadcrumb">
            <li><a href="/">Trang chủ</a></li>
            <li style={{ color: "rgba(255,255,255,0.7)" }}>Blog Tin Tức</li>
          </ul>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="news-main-container">
        <div className="container">
          <div className="row">
            {/* Blog List Area */}
            <div className="col-lg-8">
              <div className="blog-grid">
                {posts.map((post, index) => (
                  <article className="blog-card" key={index}>
                    <div className="blog-image-wrap">
                      <span className="blog-category-badge">{post.category}</span>
                      <img src={post.image} alt={post.title} />
                    </div>
                    <div className="blog-info">
                      <div className="blog-meta">
                        <span><i className="far fa-calendar-alt"></i> {post.date}</span>
                        <span><i className="far fa-user"></i> {post.author}</span>
                      </div>
                      <h3 className="blog-title">{post.title}</h3>
                      <p className="blog-excerpt">{post.description}</p>
                      <a href="#" className="read-more-btn">
                        CHI TIẾT <i className="fas fa-arrow-right"></i>
                      </a>
                    </div>
                  </article>
                ))}
              </div>

              {/* Pagination */}
              <div className="news-pagination">
                <a href="#" className="page-num active">1</a>
                <a href="#" className="page-num">2</a>
                <a href="#" className="page-num">3</a>
                <a href="#" className="page-num"><i className="fas fa-chevron-right"></i></a>
              </div>
            </div>

            {/* Sidebar Area */}
            <div className="col-lg-4">
              <aside className="news-sidebar">
                {/* Popular Posts Widget */}
                <div className="sidebar-widget">
                  <h5 className="widget-title">BÀI VIẾT NỔI BẬT</h5>
                  <div className="popular-news-list">
                    {popularPosts.map((item, index) => (
                      <div className="popular-item" key={index}>
                        <img src={item.image} alt={item.title} className="popular-thumb" />
                        <div className="popular-info">
                          <h6>{item.title}</h6>
                          <span className="date">{item.date}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Categories Widget */}
                <div className="sidebar-widget">
                  <h5 className="widget-title">DANH MỤC BLOG</h5>
                  <ul className="category-list">
                    {categories.map((cat, index) => (
                      <li key={index}>
                        <a href="#">
                          <span>{cat.name}</span>
                          <span className="count">({cat.count})</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Subscription Widget */}
                <div className="sidebar-widget ad-widget">
                  <img
                    src="https://bizweb.dktcdn.net/thumb/large/100/493/370/themes/940719/assets/shop_modal_contact_image.png?1713464283843"
                    alt="Promo"
                  />
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;

