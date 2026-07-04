import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { categories, products } from "../data/products";
import useCartStore from "../store/cartStore";

const Home = () => {
  const addItem = useCartStore((state) => state.addItem);
  const featured = products.slice(0, 6);

  return (
    <div className="flex flex-col">
      {/*Hero*/}
      <section className="relative bg-dark text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 70% 50%, #C9A84C 0%, transparent 60%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col lg:flex-row items-center gap-12">
          {/* Left  */}
          <div className="flex-1 flex flex-col gap-6">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">
              New Collection Available
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading leading-tight max-w-2xl">
              Dress Sharp. <br /> Train Harder.
            </h1>
            <p className="text-muted text-base sm:text-lg max-w-lg leading-relaxed">
              Premium jerseys, gym wear, sportswear and male fashion — all in
              one place. Built for men who mean business.
            </p>
            <div className="flex items-center gap-4 mt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
              >
                Shop Now <ArrowRight size={16} />
              </Link>
              <Link
                to="/about"
                className="text-sm font-medium text-white/70 hover:text-gold transition-colors duration-200"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex-1 w-full max-w-md lg:max-w-none">
            <div className="relative rounded-3xl overflow-hidden h-100 lg:h-125">
              <img
                src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=800"
                alt="Fashion model"
                className="w-full h-full object-cover"
              />
              {/* Gold overlay tint */}
              <div className="absolute inset-0 bg-gold/10 rounded-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold font-heading text-dark">
            Shop by Category
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.id}`}
              className="group flex flex-col items-center justify-center gap-3 bg-surface hover:bg-gold border border-border hover:border-gold rounded-2xl py-8 px-4 transition-all duration-200"
            >
              <ShoppingBag
                size={28}
                className="text-gold group-hover:text-white transition-colors duration-200"
              />
              <span className="text-sm font-semibold text-dark group-hover:text-white text-center transition-colors duration-200">
                {cat.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="bg-surface py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold font-heading text-dark">
              Featured Products
            </h2>
            <Link
              to="/shop"
              className="text-sm text-gold hover:text-gold-dark font-medium flex items-center gap-1"
            >
              See All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-shadow duration-200 group"
              >
                <div className="relative overflow-hidden h-56">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 bg-gold text-white text-[10px] font-bold px-2 py-1 rounded-lg uppercase tracking-wide">
                    {categories.find((c) => c.id === product.category)?.label}
                  </span>
                </div>
                <div className="p-4 flex flex-col gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-dark">
                      {product.name}
                    </h3>
                    <p className="text-xs text-muted mt-1 line-clamp-1">
                      {product.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-base font-bold text-gold">
                      ₦{product.price.toLocaleString()}
                    </span>
                    <button
                      onClick={() => addItem(product)}
                      className="text-xs font-semibold cursor-pointer bg-dark hover:bg-gold text-white px-4 py-2 rounded-lg transition-colors duration-200"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Promo Banner ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="relative bg-dark rounded-3xl overflow-hidden px-8 py-14 flex flex-col items-center text-center gap-5">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 50%, #C9A84C 0%, transparent 70%)",
            }}
          />
          <span className="relative text-gold text-xs font-semibold tracking-widest uppercase">
            Limited Time Offer
          </span>
          <h2 className="relative text-3xl sm:text-4xl font-bold font-heading text-white max-w-lg">
            Get 10% Off Your First Order
          </h2>
          <p className="relative text-muted text-sm max-w-md">
            Use code <span className="text-gold font-bold">DRIP10</span> at
            checkout. Valid on all categories.
          </p>
          <Link
            to="/shop"
            className="relative inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
          >
            Shop Now <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
