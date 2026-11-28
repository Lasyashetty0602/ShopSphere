
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  SlidersHorizontal,
  Sparkles,
  Truck,
  ShieldCheck,
  Heart
} from "lucide-react";

import { getProducts } from "../services/productService";
import ProductCard from "../components/ProductCard";

export default function Home({ search = "" }) {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [loading, setLoading] = useState(true);

  // Fetch products from the backend
  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      try {
        const data = await getProducts();

        if (isMounted) {
          setProducts(data);
        }
      } catch (error) {
        console.error("Failed to load products:", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  // Create categories from the available products
  const categories = useMemo(() => {
    const productCategories = products.map(p => p.category);

    return [
      "All",
      ...new Set(productCategories.filter(Boolean))
    ];
  }, [products]);

  // Filter and sort products
  const visible = useMemo(() => {
    let result = products.filter(
      p =>
        (category === "All" || p.category === category) &&
        p.name.toLowerCase().includes(search.toLowerCase())
    );

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, category, sort, search]);

  return (
    <main>
      {/* Hero section */}
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <Sparkles size={14} />
            THE EVERYDAY EDIT
          </div>

          <h1>
            Find the things
            <br />
            that <em>feel like you.</em>
          </h1>

          <p>
            Thoughtful finds for your space, your style and all
            the little moments in between.
          </p>

          <a href="#shop" className="primary-btn">
            Explore collection <ArrowRight size={17} />
          </a>

          <div className="hero-note">
            Curated with care · Made for everyday
          </div>
        </div>

        <div className="hero-photo">
          <img
            src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1300&q=90"
            alt="Curated lifestyle collection"
          />

          <div className="photo-label">
            THE NEW
            <br />
            <b>EVERYDAY</b>
            <br />
            COLLECTION
          </div>
        </div>
      </section>

      {/* Shopping benefits */}
      <section className="benefits wrap">
        <div>
          <Truck size={20} />
          <b>Thoughtfully selected</b>
          <span>Good things, chosen well</span>
        </div>

        <div>
          <ShieldCheck size={20} />
          <b>Easy everyday living</b>
          <span>Useful, beautiful essentials</span>
        </div>

        <div>
          <Heart size={20} />
          <b>A little more personal</b>
          <span>Find your kind of favourite</span>
        </div>
      </section>

      {/* Product collection */}
      <section id="shop" className="shop-section wrap">
        <div className="section-heading">
          <div>
            <div className="eyebrow">THE SHOP</div>
            <h2>
              Made to be <em>loved.</em>
            </h2>
            <p>Pieces you'll reach for, day after day.</p>
          </div>

          <span className="result-count">
            {loading ? "Loading..." : `${visible.length} products`}
          </span>
        </div>

        <div className="shop-toolbar">
          <div className="filters">
            {categories.map(c => (
              <button
                key={c}
                className={category === c ? "filter active" : "filter"}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <label className="sort">
            <SlidersHorizontal size={15} />

            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="rating">Top rated</option>
            </select>
          </label>
        </div>

        {loading ? (
          <div className="empty">
            Loading products...
          </div>
        ) : visible.length ? (
          <div className="product-grid">
            {visible.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="empty">
            No products found. Try another search or category.
          </div>
        )}
      </section>

      {/* Brand story */}
      <section id="about" className="story wrap">
        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85"
            alt="Warm minimal home interior"
          />
        </div>

        <div>
          <div className="eyebrow">
            A SLOWER KIND OF SHOPPING
          </div>

          <h2>
            Less noise.
            <br />
            <em>More meaning.</em>
          </h2>

          <p>
            ShopSphere is a curated space for everyday essentials.
            We believe the best finds aren't always the loudest —
            they're the ones that fit naturally into your life.
          </p>

          <a className="text-link" href="#shop">
            Discover the collection <ArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter">
        <div className="eyebrow">A NOTE FROM US</div>
        <h2>Good things, occasionally.</h2>
        <p>Get new arrivals and little updates in your inbox.</p>

        <form
          onSubmit={e => {
            e.preventDefault();
            alert(
              "Thanks for subscribing! Newsletter signup will be connected to the backend later."
            );
          }}
        >
          <input
            type="email"
            placeholder="Your email address"
            required
          />

          <button type="submit">
            Join us <ArrowRight size={16} />
          </button>
        </form>
      </section>
    </main>
  );
}
