import React, { useState, useEffect, useRef } from "react";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { CartProvider, useCart } from "./context/CartContext";
import { OrderProvider, useOrders } from "./context/OrderContext";
import { PRODUCTS, BLOG_POSTS, BRANDS } from "./constants";
import { ThemeColor, Product } from "./types";

// --- Components ---

const Navbar = ({
  activePage,
  setActivePage,
  searchTerm,
  setSearchTerm,
}: {
  activePage: string;
  setActivePage: (p: string) => void;
  searchTerm: string;
  setSearchTerm: (s: string) => void;
}) => {
  const { isDarkMode, toggleDarkMode, setThemeColor, themeColor } = useTheme();
  const { itemCount } = useCart();
  const [isNavCollapsed, setIsNavCollapsed] = useState(true);
  const [showColorMenu, setShowColorMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const colors: ThemeColor[] = ["orange", "red", "green", "blue", "pink"];

  const handleNavClick = (page: string) => {
    setActivePage(page);
    setIsNavCollapsed(true);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-glass sticky-top shadow-sm bg-body-tertiary">
      <div className="container">
        {/* Logo Redesign */}
        <a
          className="navbar-brand d-flex align-items-center gap-2 cursor-pointer"
          onClick={() => handleNavClick("home")}
        >
          <div className="position-relative">
            <i className="fa-solid fa-burger fs-2 text-primary"></i>
            <i
              className="fa-solid fa-leaf position-absolute top-0 end-0 text-success fs-6"
              style={{ transform: "translate(30%, -30%)" }}
            ></i>
          </div>
          <span
            className="brand-font fs-2 fw-bold"
            style={{
              background: `linear-gradient(45deg, var(--bs-primary), #ffc107)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            ThaoFood
          </span>
        </a>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={() => setIsNavCollapsed(!isNavCollapsed)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu Items */}
        <div
          className={`${isNavCollapsed ? "collapse" : ""} navbar-collapse`}
          id="navbarNav"
        >
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4 fw-bold">
            <li className="nav-item">
              <button
                className={`nav-link btn btn-link text-decoration-none px-3 ${
                  activePage === "home" ? "active text-primary" : ""
                }`}
                onClick={() => handleNavClick("home")}
              >
                TRANG CHỦ
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link btn btn-link text-decoration-none px-3 ${
                  activePage === "stores" ? "active text-primary" : ""
                }`}
                onClick={() => handleNavClick("stores")}
              >
                CỬA HÀNG
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link btn btn-link text-decoration-none px-3 ${
                  activePage === "blog" ? "active text-primary" : ""
                }`}
                onClick={() => handleNavClick("blog")}
              >
                BÀI VIẾT
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link btn btn-link text-decoration-none px-3 ${
                  activePage === "brands" ? "active text-primary" : ""
                }`}
                onClick={() => handleNavClick("brands")}
              >
                THƯƠNG HIỆU
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link btn btn-link text-decoration-none px-3 ${
                  activePage === "contact" ? "active text-primary" : ""
                }`}
                onClick={() => handleNavClick("contact")}
              >
                LIÊN HỆ
              </button>
            </li>
          </ul>

          {/* Search */}
          <div
            className="d-flex me-3 mb-2 mb-lg-0 position-relative"
            style={{ minWidth: "200px" }}
          >
            <input
              className="form-control rounded-pill ps-3 pe-5 bg-light border-0"
              type="search"
              placeholder="Tìm món ngon..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button
              className="btn position-absolute top-50 end-0 translate-middle-y rounded-circle text-muted"
              onClick={() => handleNavClick("stores")}
            >
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
          </div>

          {/* Icons Group */}
          <div className="d-flex align-items-center gap-2">
            {/* Theme Color Dropdown */}
            <div className="dropdown">
              <button
                className="btn btn-light rounded-circle shadow-sm"
                type="button"
                onClick={() => setShowColorMenu(!showColorMenu)}
              >
                <i className="fa-solid fa-palette"></i>
              </button>
              <div
                className={`dropdown-menu dropdown-menu-end p-2 ${
                  showColorMenu ? "show" : ""
                }`}
                style={{ minWidth: "150px" }}
              >
                <div className="d-flex justify-content-between">
                  {colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => {
                        setThemeColor(c);
                        setShowColorMenu(false);
                      }}
                      className={`btn btn-sm rounded-circle border-0 ${
                        themeColor === c ? "ring" : ""
                      }`}
                      style={{
                        backgroundColor:
                          c === "orange"
                            ? "#fd7e14"
                            : c === "red"
                            ? "#dc3545"
                            : c === "green"
                            ? "#198754"
                            : c === "blue"
                            ? "#0d6efd"
                            : "#d63384",
                        width: "24px",
                        height: "24px",
                      }}
                    ></button>
                  ))}
                </div>
              </div>
            </div>

            {/* Dark Mode */}
            <button
              className="btn btn-light rounded-circle shadow-sm"
              onClick={toggleDarkMode}
            >
              {isDarkMode ? (
                <i className="fa-solid fa-sun text-warning"></i>
              ) : (
                <i className="fa-solid fa-moon"></i>
              )}
            </button>

            {/* Cart */}
            <button
              className="btn btn-light rounded-circle position-relative shadow-sm"
              onClick={() => handleNavClick("cart")}
            >
              <i className="fa-solid fa-cart-shopping"></i>
              {itemCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger border border-light">
                  {itemCount}
                </span>
              )}
            </button>

            {/* User Dropdown */}
            <div className="dropdown">
              <button
                className="btn btn-light rounded-circle shadow-sm"
                onClick={() => setShowUserMenu(!showUserMenu)}
              >
                <i className="fa-solid fa-user"></i>
              </button>
              <div
                className={`dropdown-menu dropdown-menu-end ${
                  showUserMenu ? "show" : ""
                }`}
              >
                <button
                  className="dropdown-item"
                  onClick={() => {
                    handleNavClick("login");
                    setShowUserMenu(false);
                  }}
                >
                  Đăng nhập
                </button>
                <button
                  className="dropdown-item"
                  onClick={() => {
                    handleNavClick("register");
                    setShowUserMenu(false);
                  }}
                >
                  Đăng ký
                </button>
                <li>
                  <hr className="dropdown-divider" />
                </li>
                <button
                  className="dropdown-item text-danger"
                  onClick={() => {
                    handleNavClick("admin");
                    setShowUserMenu(false);
                  }}
                >
                  Trang Admin
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

const HeroCarousel = () => {
  return (
    <div
      id="heroCarousel"
      className="carousel slide carousel-fade mb-5"
      data-bs-ride="carousel"
      data-bs-interval="4000"
    >
      <div className="carousel-indicators">
        <button
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide-to="0"
          className="active"
        ></button>
        <button
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide-to="1"
        ></button>
        <button
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide-to="2"
        ></button>
      </div>
      <div className="carousel-inner">
        {/* Slide 1 */}
        <div className="carousel-item active" style={{ height: "65vh" }}>
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1920&auto=format&fit=crop"
            className="d-block w-100 h-100 object-fit-cover"
            alt="Food 1"
          />
          <div
            className="carousel-caption d-none d-md-block p-5 rounded-3 shadow-lg"
            style={{
              background: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(5px)",
              bottom: "15%",
            }}
          >
            <h1 className="display-3 fw-bold brand-font text-warning animate__animated animate__fadeInDown">
              THIÊN ĐƯỜNG ĂN VẶT
            </h1>
            <p className="lead fs-4 text-white">
              Bánh tráng trộn, trà sữa, xiên que - Ngon quên lối về!
            </p>
            <button className="btn btn-primary btn-lg rounded-pill px-5 fw-bold shadow mt-3 text-uppercase">
              Đặt Món Ngay
            </button>
          </div>
        </div>
        {/* Slide 2 */}
        <div className="carousel-item" style={{ height: "65vh" }}>
          <img
            src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=1920&auto=format&fit=crop"
            className="d-block w-100 h-100 object-fit-cover"
            alt="Food 2"
          />
          <div
            className="carousel-caption d-none d-md-block p-5 rounded-3 shadow-lg"
            style={{
              background: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(5px)",
              bottom: "15%",
            }}
          >
            <h1 className="display-3 fw-bold brand-font text-info">
              GIẢI NHIỆT MÙA HÈ
            </h1>
            <p className="lead fs-4 text-white">
              Menu trà trái cây tươi mát lạnh sảng khoái
            </p>
            <button className="btn btn-info btn-lg rounded-pill px-5 fw-bold shadow mt-3 text-white text-uppercase">
              Xem Menu
            </button>
          </div>
        </div>
        {/* Slide 3 */}
        <div className="carousel-item" style={{ height: "65vh" }}>
          <img
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1920&auto=format&fit=crop"
            className="d-block w-100 h-100 object-fit-cover"
            alt="Food 3"
          />
          <div
            className="carousel-caption d-none d-md-block p-5 rounded-3 shadow-lg"
            style={{
              background: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(5px)",
              bottom: "15%",
            }}
          >
            <h1 className="display-3 fw-bold brand-font text-success">
              GIAO HÀNG SIÊU TỐC
            </h1>
            <p className="lead fs-4 text-white">
              Nóng hổi vừa thổi vừa ăn - Chỉ 30 phút là có mặt
            </p>
            <button className="btn btn-success btn-lg rounded-pill px-5 fw-bold shadow mt-3 text-uppercase">
              Gọi Ship Ngay
            </button>
          </div>
        </div>
      </div>
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#heroCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#heroCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
};

const ProductCard = ({
  product,
  className = "col-6 col-md-3 mb-4",
}: {
  product: Product;
  className?: string;
}) => {
  const { addToCart } = useCart();

  return (
    <div className={className}>
      <div className="card h-100 product-card border-0 shadow-sm rounded-4 overflow-hidden">
        <div
          className="position-relative overflow-hidden"
          style={{ height: "220px" }}
        >
          <img
            src={product.image}
            className="card-img-top w-100 h-100 object-fit-cover hover-scale"
            alt={product.name}
          />
          <div className="position-absolute top-0 end-0 m-2">
            <span className="badge bg-white text-warning shadow-sm rounded-pill px-2 py-1">
              <i className="fa-solid fa-star me-1"></i>
              {product.rating}
            </span>
          </div>
          {product.category === "food" && (
            <span className="badge bg-danger position-absolute top-0 start-0 m-2 shadow-sm">
              Hot
            </span>
          )}
        </div>
        <div className="card-body d-flex flex-column p-3">
          <small
            className="text-muted text-uppercase fw-bold mb-1"
            style={{ fontSize: "0.7rem" }}
          >
            {product.category === "food" ? "Món Ăn" : "Thức Uống"}
          </small>
          <h6
            className="card-title fw-bold text-truncate mb-1"
            title={product.name}
            style={{ fontSize: "1.1rem" }}
          >
            {product.name}
          </h6>
          <p
            className="card-text text-secondary small flex-grow-1"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              fontSize: "0.85rem",
            }}
          >
            {product.description}
          </p>
          <div className="d-flex justify-content-between align-items-center mt-2">
            <h5 className="mb-0 text-primary fw-bold font-monospace">
              {product.price.toLocaleString("vi-VN")}đ
            </h5>
            <button
              className="btn btn-primary rounded-circle btn-sm d-flex align-items-center justify-content-center shadow hover-scale"
              style={{ width: "40px", height: "40px" }}
              onClick={() => addToCart(product)}
            >
              <i className="fa-solid fa-cart-plus fs-6"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductSlider = ({
  title,
  subtitle,
  products,
  onViewAll,
}: {
  title: string;
  subtitle?: string;
  products: Product[];
  onViewAll: () => void;
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      // Scroll by width of container / 2 to show next set of items
      const scrollAmount = current.clientWidth / 1.5;

      if (direction === "left") {
        current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  return (
    <div className="mb-5 fade-in position-relative group">
      <div className="d-flex justify-content-between align-items-end mb-4 px-2">
        <div>
          <h2 className="fw-bold mb-0 brand-font text-primary">{title}</h2>
          {subtitle && <p className="text-muted mb-0">{subtitle}</p>}
        </div>
        <button
          className="btn btn-outline-primary rounded-pill px-4 fw-bold"
          onClick={onViewAll}
        >
          Xem tất cả <i className="fa-solid fa-arrow-right ms-2"></i>
        </button>
      </div>

      {/* Navigation Buttons */}
      <div className="position-relative">
        <button
          className="btn btn-white bg-white text-primary shadow rounded-circle position-absolute start-0 top-50 translate-middle-y z-3 d-none d-md-flex align-items-center justify-content-center"
          style={{ width: "45px", height: "45px", marginLeft: "-20px" }}
          onClick={() => scroll("left")}
        >
          <i className="fa-solid fa-chevron-left"></i>
        </button>

        {/* Horizontal Scroll Container */}
        <div
          ref={scrollRef}
          className="d-flex flex-nowrap overflow-auto pb-4 gap-4 px-2 no-scrollbar"
          style={{ scrollBehavior: "smooth" }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="col-10 col-sm-6 col-md-4 col-lg-3"
              style={{ flex: "0 0 auto", width: "280px" }}
            >
              <ProductCard product={product} className="w-100 h-100" />
            </div>
          ))}
        </div>

        <button
          className="btn btn-white bg-white text-primary shadow rounded-circle position-absolute end-0 top-50 translate-middle-y z-3 d-none d-md-flex align-items-center justify-content-center"
          style={{ width: "45px", height: "45px", marginRight: "-20px" }}
          onClick={() => scroll("right")}
        >
          <i className="fa-solid fa-chevron-right"></i>
        </button>
      </div>
    </div>
  );
};

const StorePage = ({ activePage }: { activePage: string }) => {
  const [filter, setFilter] = useState<
    "all" | "food" | "drink" | "spicy" | "sweet"
  >("all");

  // Logic filter
  const getFilteredProducts = () => {
    if (filter === "all") return PRODUCTS;
    if (filter === "food") return PRODUCTS.filter((p) => p.category === "food");
    if (filter === "drink")
      return PRODUCTS.filter((p) => p.category === "drink");
    if (filter === "spicy")
      return PRODUCTS.filter(
        (p) =>
          p.description.toLowerCase().includes("cay") ||
          p.name.toLowerCase().includes("cay") ||
          p.description.toLowerCase().includes("ớt")
      );
    if (filter === "sweet")
      return PRODUCTS.filter(
        (p) =>
          p.category === "drink" ||
          p.description.toLowerCase().includes("ngọt") ||
          p.name.toLowerCase().includes("chè") ||
          p.name.toLowerCase().includes("sữa")
      );
    return PRODUCTS;
  };

  const displayedProducts = getFilteredProducts();

  return (
    <div className="container py-4 fade-in">
      <div className="text-center mb-5">
        <h1 className="fw-bold brand-font display-4 text-primary">
          Thực Đơn Của Quán
        </h1>
        <p className="text-muted lead">
          Hơn 20+ món ăn vặt và đồ uống hấp dẫn đang chờ bạn
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="d-flex justify-content-center flex-wrap gap-2 mb-5">
        <button
          className={`btn rounded-pill px-4 fw-bold ${
            filter === "all" ? "btn-primary" : "btn-outline-secondary"
          }`}
          onClick={() => setFilter("all")}
        >
          Tất Cả
        </button>
        <button
          className={`btn rounded-pill px-4 fw-bold ${
            filter === "food" ? "btn-primary" : "btn-outline-secondary"
          }`}
          onClick={() => setFilter("food")}
        >
          🍕 Đồ Ăn
        </button>
        <button
          className={`btn rounded-pill px-4 fw-bold ${
            filter === "drink" ? "btn-primary" : "btn-outline-secondary"
          }`}
          onClick={() => setFilter("drink")}
        >
          🥤 Nước Uống
        </button>
        <button
          className={`btn rounded-pill px-4 fw-bold ${
            filter === "spicy" ? "btn-primary" : "btn-outline-secondary"
          }`}
          onClick={() => setFilter("spicy")}
        >
          🌶️ Món Cay
        </button>
        <button
          className={`btn rounded-pill px-4 fw-bold ${
            filter === "sweet" ? "btn-primary" : "btn-outline-secondary"
          }`}
          onClick={() => setFilter("sweet")}
        >
          🍰 Đồ Ngọt
        </button>
      </div>

      <div className="row g-4">
        {displayedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {displayedProducts.length === 0 && (
        <div className="text-center py-5 text-muted">
          <i className="fa-regular fa-face-frown display-1 mb-3"></i>
          <p>Không tìm thấy món nào trong danh mục này.</p>
        </div>
      )}
    </div>
  );
};

const CartPage = ({
  setActivePage,
}: {
  setActivePage: (p: string) => void;
}) => {
  const { items, updateQuantity, removeFromCart, clearCart, total } = useCart();
  const { addOrder } = useOrders();
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    phone: "",
    address: "",
  });
  const [isCheckout, setIsCheckout] = useState(false);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    addOrder({
      customerName: customerInfo.name,
      phone: customerInfo.phone,
      address: customerInfo.address,
      items: items,
      total: total,
    });

    clearCart();
    alert("Đặt hàng thành công!");
    setActivePage("home");
  };

  if (items.length === 0 && !isCheckout) {
    return (
      <div className="container py-5 text-center fade-in">
        <div className="py-5">
          <i className="fa-solid fa-basket-shopping display-1 text-secondary mb-3 opacity-25"></i>
          <h2 className="fw-bold">Giỏ hàng đang đói :(</h2>
          <p className="text-muted mb-4">
            Bạn chưa chọn món nào cả. Hãy dạo một vòng nhé!
          </p>
          <button
            onClick={() => setActivePage("stores")}
            className="btn btn-primary px-5 py-2 rounded-pill fw-bold shadow"
          >
            Đi Mua Sắm Ngay
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4 fade-in">
      <h2 className="mb-4 fw-bold brand-font">
        <i className="fa-solid fa-cart-shopping me-2"></i>Giỏ Hàng Của Bạn
      </h2>
      <div className="row g-4">
        {/* Cart Items */}
        <div className="col-lg-8">
          <div className="card shadow-sm border-0 rounded-4">
            <div className="card-body p-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="d-flex align-items-center gap-3 mb-3 pb-3 border-bottom last-child-no-border"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="rounded-3"
                    style={{
                      width: "90px",
                      height: "90px",
                      objectFit: "cover",
                    }}
                  />
                  <div className="flex-grow-1">
                    <h6 className="fw-bold mb-1">{item.name}</h6>
                    <p className="text-primary fw-bold mb-0">
                      {item.price.toLocaleString("vi-VN")}đ
                    </p>
                  </div>
                  <div className="d-flex align-items-center gap-2 bg-light rounded-pill p-1 border">
                    <button
                      className="btn btn-sm rounded-circle"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <i className="fa-solid fa-minus small"></i>
                    </button>
                    <span className="fw-bold px-2">{item.quantity}</span>
                    <button
                      className="btn btn-sm rounded-circle"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <i className="fa-solid fa-plus small"></i>
                    </button>
                  </div>
                  <button
                    className="btn text-danger ms-2 hover-scale"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <i className="fa-regular fa-trash-can"></i>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Checkout Info */}
        <div className="col-lg-4">
          <div
            className="card shadow-sm border-0 position-sticky rounded-4 bg-light"
            style={{ top: "100px" }}
          >
            <div className="card-body p-4">
              <h5 className="card-title fw-bold mb-4">Tóm tắt đơn hàng</h5>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Tạm tính:</span>
                <span>{total.toLocaleString("vi-VN")}đ</span>
              </div>
              <div className="d-flex justify-content-between mb-3 border-bottom pb-3">
                <span className="text-muted">Phí giao hàng:</span>
                <span className="text-success fw-bold">Miễn phí</span>
              </div>
              <div className="d-flex justify-content-between mb-4">
                <span className="h5 fw-bold">Tổng cộng:</span>
                <span className="h4 fw-bold text-primary">
                  {total.toLocaleString("vi-VN")}đ
                </span>
              </div>

              {!isCheckout ? (
                <button
                  className="btn btn-primary w-100 py-3 fw-bold rounded-pill shadow-sm"
                  onClick={() => setIsCheckout(true)}
                >
                  THANH TOÁN
                </button>
              ) : (
                <form onSubmit={handleCheckout} className="fade-in">
                  <div className="mb-2">
                    <input
                      required
                      className="form-control"
                      placeholder="Họ và tên"
                      value={customerInfo.name}
                      onChange={(e) =>
                        setCustomerInfo({
                          ...customerInfo,
                          name: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="mb-2">
                    <input
                      required
                      className="form-control"
                      placeholder="Số điện thoại"
                      value={customerInfo.phone}
                      onChange={(e) =>
                        setCustomerInfo({
                          ...customerInfo,
                          phone: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="mb-3">
                    <textarea
                      required
                      className="form-control"
                      placeholder="Địa chỉ giao hàng chi tiết"
                      rows={2}
                      value={customerInfo.address}
                      onChange={(e) =>
                        setCustomerInfo({
                          ...customerInfo,
                          address: e.target.value,
                        })
                      }
                    ></textarea>
                  </div>
                  <div className="d-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-outline-secondary flex-fill rounded-pill"
                      onClick={() => setIsCheckout(false)}
                    >
                      Quay lại
                    </button>
                    <button
                      type="submit"
                      className="btn btn-primary flex-fill fw-bold rounded-pill shadow-sm"
                    >
                      Xác nhận
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AdminPage = () => {
  const { orders, updateOrderStatus } = useOrders();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <span className="badge bg-warning text-dark">Đang xử lý</span>;
      case "shipping":
        return <span className="badge bg-primary">Đang giao</span>;
      case "delivered":
        return <span className="badge bg-success">Đã giao</span>;
      case "cancelled":
        return <span className="badge bg-danger">Đã hủy</span>;
      default:
        return null;
    }
  };

  return (
    <div className="container py-4 fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold brand-font">
          <i className="fa-solid fa-user-shield me-2"></i>Quản Lý Đơn Hàng
        </h2>
        <span className="badge bg-secondary">{orders.length} Đơn hàng</span>
      </div>

      <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th scope="col" className="ps-4 py-3">
                  Mã ĐH
                </th>
                <th scope="col">Khách hàng</th>
                <th scope="col">Chi tiết món</th>
                <th scope="col">Tổng tiền</th>
                <th scope="col">Ngày đặt</th>
                <th scope="col">Trạng thái</th>
                <th scope="col" className="pe-4">
                  Cập nhật
                </th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="ps-4 text-muted small fw-bold">#{order.id}</td>
                  <td>
                    <div className="fw-bold">{order.customerName}</div>
                    <div className="small text-muted">{order.phone}</div>
                  </td>
                  <td>
                    {order.items.map((i) => (
                      <div key={i.id} className="small text-nowrap">
                        <span className="fw-bold text-primary">
                          {i.quantity}x
                        </span>{" "}
                        {i.name}
                      </div>
                    ))}
                  </td>
                  <td className="fw-bold text-success">
                    {order.total.toLocaleString("vi-VN")}đ
                  </td>
                  <td className="small text-muted">{order.date}</td>
                  <td>{getStatusBadge(order.status)}</td>
                  <td className="pe-4">
                    <select
                      className="form-select form-select-sm border-0 bg-light"
                      style={{ width: "130px", fontWeight: 500 }}
                      value={order.status}
                      onChange={(e) =>
                        updateOrderStatus(order.id, e.target.value as any)
                      }
                    >
                      <option value="pending">⏳ Xử lý</option>
                      <option value="shipping">🚚 Giao hàng</option>
                      <option value="delivered">✅ Hoàn tất</option>
                      <option value="cancelled">❌ Hủy đơn</option>
                    </select>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-5 text-muted">
                    Chưa có đơn hàng nào
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const AuthForm = ({
  type,
  setActivePage,
}: {
  type: "login" | "register" | "forgot";
  setActivePage: (p: string) => void;
}) => {
  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-80 py-5 fade-in">
      <div
        className="card shadow-lg border-0 rounded-4 overflow-hidden"
        style={{ maxWidth: "450px", width: "100%" }}
      >
        <div className="card-body p-5">
          <div className="text-center mb-4">
            <div className="text-primary mb-3">
              <i className="fa-solid fa-cookie-bite display-1"></i>
            </div>
            <h3 className="fw-bold brand-font">
              {type === "login"
                ? "Đăng Nhập"
                : type === "register"
                ? "Đăng Ký Tài Khoản"
                : "Quên Mật Khẩu"}
            </h3>
            <p className="text-muted">Chào mừng bạn đến với ThaoFood</p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setActivePage("home");
            }}
          >
            {type === "register" && (
              <div className="mb-3">
                <label className="form-label fw-bold small text-muted">
                  HỌ VÀ TÊN
                </label>
                <input
                  type="text"
                  className="form-control form-control-lg bg-light border-0"
                  placeholder="Nguyễn Văn A"
                  required
                />
              </div>
            )}

            <div className="mb-3">
              <label className="form-label fw-bold small text-muted">
                EMAIL
              </label>
              <input
                type="email"
                className="form-control form-control-lg bg-light border-0"
                placeholder="email@example.com"
                required
              />
            </div>

            {type !== "forgot" && (
              <div className="mb-3">
                <label className="form-label fw-bold small text-muted">
                  MẬT KHẨU
                </label>
                <input
                  type="password"
                  className="form-control form-control-lg bg-light border-0"
                  placeholder="••••••••"
                  required
                />
              </div>
            )}

            {type === "register" && (
              <div className="mb-3">
                <label className="form-label fw-bold small text-muted">
                  NHẬP LẠI MẬT KHẨU
                </label>
                <input
                  type="password"
                  className="form-control form-control-lg bg-light border-0"
                  placeholder="••••••••"
                  required
                />
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary w-100 py-3 fw-bold mt-2 shadow-sm rounded-pill text-uppercase"
            >
              {type === "login"
                ? "Đăng Nhập"
                : type === "register"
                ? "Đăng Ký"
                : "Gửi Yêu Cầu"}
            </button>
          </form>

          <div className="mt-4 text-center small">
            {type === "login" && (
              <>
                <p>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setActivePage("forgot");
                    }}
                    className="text-decoration-none"
                  >
                    Quên mật khẩu?
                  </a>
                </p>
                <p className="mb-0 text-muted">
                  Chưa có tài khoản?{" "}
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setActivePage("register");
                    }}
                    className="fw-bold text-primary text-decoration-none"
                  >
                    Đăng ký ngay
                  </a>
                </p>
              </>
            )}
            {type === "register" && (
              <p className="mb-0 text-muted">
                Đã có tài khoản?{" "}
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setActivePage("login");
                  }}
                  className="fw-bold text-primary text-decoration-none"
                >
                  Đăng nhập
                </a>
              </p>
            )}
            {type === "forgot" && (
              <p className="mb-0">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setActivePage("login");
                  }}
                  className="fw-bold text-primary text-decoration-none"
                >
                  Quay lại đăng nhập
                </a>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const BlogList = () => {
  return (
    <div className="container py-5 fade-in">
      <h2 className="text-center fw-bold mb-2 brand-font text-primary">
        Góc Ẩm Thực & Review
      </h2>
      <p className="text-center text-muted mb-5">
        Chia sẻ đam mê ăn uống cùng cộng đồng
      </p>
      <div className="row g-4">
        {BLOG_POSTS.map((post) => (
          <div key={post.id} className="col-md-4">
            <div className="card h-100 shadow-sm border-0 product-card rounded-4 overflow-hidden">
              <div className="position-relative">
                <img
                  src={post.image}
                  className="card-img-top"
                  alt={post.title}
                  style={{ height: "220px", objectFit: "cover" }}
                />
                <div className="position-absolute bottom-0 start-0 bg-primary text-white px-3 py-1 rounded-end-3 mb-3">
                  {post.date}
                </div>
              </div>
              <div className="card-body p-4">
                <h5 className="card-title fw-bold mb-3 hover-text-primary cursor-pointer">
                  {post.title}
                </h5>
                <p className="card-text text-muted small line-clamp-3">
                  {post.excerpt}
                </p>
                <button className="btn btn-outline-primary btn-sm rounded-pill px-3 fw-bold mt-2">
                  Đọc tiếp
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ContactPage = () => {
  return (
    <div className="container py-5 fade-in">
      <div className="row g-5 align-items-center">
        <div className="col-md-6">
          <h1 className="fw-bold brand-font mb-3 text-primary">
            Liên Hệ Với Chúng Tôi
          </h1>
          <p className="lead text-muted mb-5">
            Bạn thèm gì? Cần tư vấn? Đừng ngần ngại liên hệ nhé!
          </p>

          <div className="d-flex align-items-center gap-4 mb-4 bg-white p-3 rounded-4 shadow-sm">
            <div
              className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
              style={{ width: "50px", height: "50px" }}
            >
              <i className="fa-solid fa-location-dot fs-5"></i>
            </div>
            <div>
              <h6 className="fw-bold mb-1 text-uppercase text-muted small">
                Địa chỉ cửa hàng
              </h6>
              <p className="mb-0 fw-bold">123 Đường Ăn Vặt, Quận 1, TP.HCM</p>
            </div>
          </div>

          <div className="d-flex align-items-center gap-4 mb-4 bg-white p-3 rounded-4 shadow-sm">
            <div
              className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
              style={{ width: "50px", height: "50px" }}
            >
              <i className="fa-solid fa-phone fs-5"></i>
            </div>
            <div>
              <h6 className="fw-bold mb-1 text-uppercase text-muted small">
                Hotline đặt hàng
              </h6>
              <p className="mb-0 fw-bold">1900 1234 (8h - 22h)</p>
            </div>
          </div>

          <div className="d-flex align-items-center gap-4 bg-white p-3 rounded-4 shadow-sm">
            <div
              className="bg-danger text-white rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
              style={{ width: "50px", height: "50px" }}
            >
              <i className="fa-solid fa-envelope fs-5"></i>
            </div>
            <div>
              <h6 className="fw-bold mb-1 text-uppercase text-muted small">
                Email hỗ trợ
              </h6>
              <p className="mb-0 fw-bold">support@ThaoFood.vn</p>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
            <div className="card-header bg-primary text-white p-4 text-center">
              <h4 className="fw-bold mb-0 brand-font">Gửi Tin Nhắn</h4>
            </div>
            <div className="card-body p-4 bg-light">
              <form>
                <div className="row mb-3">
                  <div className="col-6">
                    <input
                      type="text"
                      className="form-control border-0 bg-white py-3"
                      placeholder="Tên của bạn"
                    />
                  </div>
                  <div className="col-6">
                    <input
                      type="text"
                      className="form-control border-0 bg-white py-3"
                      placeholder="Số điện thoại"
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <input
                    type="email"
                    className="form-control border-0 bg-white py-3"
                    placeholder="Email liên hệ"
                  />
                </div>
                <div className="mb-4">
                  <textarea
                    className="form-control border-0 bg-white"
                    rows={5}
                    placeholder="Bạn cần hỗ trợ gì..."
                  ></textarea>
                </div>
                <button className="btn btn-primary w-100 py-3 fw-bold rounded-pill shadow">
                  Gửi Ngay
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const BrandsList = ({ title, items }: { title: string; items: any[] }) => (
  <div className="container py-5 fade-in">
    <div className="text-center mb-5">
      <h2 className="fw-bold brand-font text-primary">{title}</h2>
      <p className="text-muted">
        Các đối tác tin cậy cung cấp nguyên liệu sạch
      </p>
    </div>
    <div className="row g-4 justify-content-center">
      {items.map((item, idx) => (
        <div key={idx} className="col-6 col-sm-4 col-md-3 col-lg-2">
          <div className="card h-100 text-center border-0 shadow-sm py-4 product-card rounded-4">
            <div
              className="mx-auto bg-light rounded-circle d-flex align-items-center justify-content-center mb-3 text-primary fs-3 fw-bold shadow-inner"
              style={{
                width: "80px",
                height: "80px",
                border: "2px solid var(--bs-primary)",
              }}
            >
              {item.logo}
            </div>
            <h6 className="fw-bold text-dark">{item.name}</h6>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// --- Main App Component ---

const AppContent = () => {
  const [activePage, setActivePage] = useState("home");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = PRODUCTS.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderPage = () => {
    switch (activePage) {
      case "home":
        return (
          <>
            <HeroCarousel />
            <div className="container fade-in">
              {searchTerm ? (
                // Search Results View
                <div className="py-4">
                  <h3 className="fw-bold mb-4 border-start border-4 border-primary ps-3">
                    Kết quả tìm kiếm cho: "{searchTerm}"
                  </h3>
                  {filteredProducts.length > 0 ? (
                    <div className="row">
                      {filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-5 text-muted">
                      Không tìm thấy sản phẩm nào.
                    </div>
                  )}
                </div>
              ) : (
                // Standard Home View with MORE SECTIONS
                <>
                  <ProductSlider
                    title="🔥 Món Ngon Đề Xuất"
                    subtitle="Được yêu thích nhất tuần qua"
                    products={PRODUCTS.filter((p) => p.rating >= 4.8)}
                    onViewAll={() => setActivePage("stores")}
                  />

                  {/* Promo Banner Middle */}
                  <div className="row my-5 g-0 rounded-4 overflow-hidden shadow-sm">
                    <div className="col-md-6 bg-warning d-flex align-items-center justify-content-center p-5 text-center text-md-start">
                      <div>
                        <span className="badge bg-danger mb-2">HOT DEAL</span>
                        <h2 className="display-5 fw-bold brand-font text-dark mb-3">
                          COMBO SIÊU HỜI
                        </h2>
                        <p className="lead mb-4">
                          Mua 2 tặng 1 vào khung giờ vàng 14h - 16h hàng ngày.
                        </p>
                        <button
                          className="btn btn-dark rounded-pill px-4 fw-bold"
                          onClick={() => setActivePage("stores")}
                        >
                          Xem Chi Tiết
                        </button>
                      </div>
                    </div>
                    <div className="col-md-6" style={{ minHeight: "300px" }}>
                      <img
                        src="https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=1000&auto=format&fit=crop"
                        className="w-100 h-100 object-fit-cover"
                        alt="Banner"
                      />
                    </div>
                  </div>

                  <ProductSlider
                    title="🥤 Đồ Uống Giải Khát"
                    subtitle="Trà sữa, trà trái cây tươi mát"
                    products={PRODUCTS.filter((p) => p.category === "drink")}
                    onViewAll={() => setActivePage("stores")}
                  />
                  <ProductSlider
                    title="🌶️ Ăn Vặt Cay Nồng"
                    subtitle="Thách thức vị giác của bạn"
                    products={PRODUCTS.filter(
                      (p) =>
                        p.category === "food" &&
                        (p.description.toLowerCase().includes("cay") ||
                          p.name.includes("Mì"))
                    )}
                    onViewAll={() => setActivePage("stores")}
                  />
                  <ProductSlider
                    title="🍰 Món Mới Lên Sàn"
                    subtitle="Cập nhật những món hot trend"
                    products={PRODUCTS.slice(14, 22)}
                    onViewAll={() => setActivePage("stores")}
                  />
                </>
              )}
            </div>
          </>
        );
      case "cart":
        return <CartPage setActivePage={setActivePage} />;
      case "admin":
        return <AdminPage />;
      case "login":
        return <AuthForm type="login" setActivePage={setActivePage} />;
      case "register":
        return <AuthForm type="register" setActivePage={setActivePage} />;
      case "forgot":
        return <AuthForm type="forgot" setActivePage={setActivePage} />;
      case "blog":
        return <BlogList />;
      case "contact":
        return <ContactPage />;
      case "brands":
        return <BrandsList title="Thương Hiệu Đối Tác" items={BRANDS} />;
      case "stores":
        return <StorePage activePage={activePage} />;
      default:
        return <div>404 Page Not Found</div>;
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
      <main className="flex-grow-1">{renderPage()}</main>
      <footer className="bg-dark text-white py-5 mt-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <h4 className="fw-bold mb-3 brand-font text-primary">ThaoFood</h4>
              <p className="text-secondary mb-4">
                Thiên đường ăn vặt số 1 Việt Nam. Chúng tôi cam kết mang đến
                những món ăn ngon, sạch và giá cả hợp lý nhất cho giới trẻ.
              </p>
              <div className="d-flex gap-3">
                <button className="btn btn-outline-light rounded-circle">
                  <i className="fa-brands fa-facebook-f"></i>
                </button>
                <button className="btn btn-outline-light rounded-circle">
                  <i className="fa-brands fa-instagram"></i>
                </button>
                <button className="btn btn-outline-light rounded-circle">
                  <i className="fa-brands fa-tiktok"></i>
                </button>
              </div>
            </div>
            <div className="col-lg-2 col-md-3 col-6">
              <h6 className="fw-bold mb-3 text-uppercase">Về Chúng Tôi</h6>
              <ul className="list-unstyled text-secondary small">
                <li className="mb-2">
                  <a
                    href="#"
                    className="text-decoration-none text-secondary hover-text-white"
                  >
                    Giới thiệu
                  </a>
                </li>
                <li className="mb-2">
                  <a
                    href="#"
                    className="text-decoration-none text-secondary hover-text-white"
                  >
                    Tuyển dụng
                  </a>
                </li>
                <li className="mb-2">
                  <a
                    href="#"
                    className="text-decoration-none text-secondary hover-text-white"
                  >
                    Điều khoản
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-lg-2 col-md-3 col-6">
              <h6 className="fw-bold mb-3 text-uppercase">Hỗ Trợ</h6>
              <ul className="list-unstyled text-secondary small">
                <li className="mb-2">
                  <a
                    href="#"
                    className="text-decoration-none text-secondary hover-text-white"
                  >
                    Hướng dẫn mua
                  </a>
                </li>
                <li className="mb-2">
                  <a
                    href="#"
                    className="text-decoration-none text-secondary hover-text-white"
                  >
                    Chính sách đổi trả
                  </a>
                </li>
                <li className="mb-2">
                  <a
                    href="#"
                    className="text-decoration-none text-secondary hover-text-white"
                  >
                    Bảo mật thông tin
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-lg-4 col-md-12">
              <h6 className="fw-bold mb-3 text-uppercase">Đăng Ký Nhận Tin</h6>
              <p className="text-secondary small mb-3">
                Nhận mã giảm giá 50% cho đơn hàng đầu tiên.
              </p>
              <div className="input-group mb-3">
                <input
                  type="text"
                  className="form-control border-secondary bg-dark text-white"
                  placeholder="Email của bạn"
                />
                <button className="btn btn-primary fw-bold" type="button">
                  ĐĂNG KÝ
                </button>
              </div>
            </div>
          </div>
          <hr className="border-secondary my-4 opacity-25" />
          <div className="d-flex justify-content-between align-items-center flex-wrap">
            <div className="text-secondary small">
              © 2024 ThaoFood. All rights reserved.
            </div>
            <div className="text-secondary small">
              Thiết kế với{" "}
              <i className="fa-solid fa-heart text-danger mx-1"></i> bởi
              Bootstrap 5
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <OrderProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </OrderProvider>
    </ThemeProvider>
  );
};

export default App;
