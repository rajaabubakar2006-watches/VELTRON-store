
"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { products, money } from "@/lib/products";
import { addProductToCart, CART_KEY, CartItem } from "@/components/ProductPurchase";

const WHATSAPP_NUMBER = "923122233663";

type Order = {
  message: string;
  total: number;
  name: string;
  items: CartItem[];
};

export default function Storefront() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [order, setOrder] = useState<Order | null>(null);

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    city: "",
    address: "",
  });

  useEffect(() => {
    const loadCart = () => {
      try {
        setCart(JSON.parse(localStorage.getItem(CART_KEY) || "[]"));
      } catch {
        setCart([]);
      }
    };

    loadCart();
    window.addEventListener("storage", loadCart);
    window.addEventListener("veltron-cart-updated", loadCart);

    return () => {
      window.removeEventListener("storage", loadCart);
      window.removeEventListener("veltron-cart-updated", loadCart);
    };
  }, []);

  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.slug === item.slug);
    return sum + item.qty * (product?.price || 0);
  }, 0);

  const update = (slug: string, delta: number) => {
    const next = cart
      .map(item =>
        item.slug === slug
          ? { ...item, qty: item.qty + delta }
          : item
      )
      .filter(item => item.qty > 0);

    setCart(next);
    localStorage.setItem(CART_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event("veltron-cart-updated"));
  };

  const createOrderMessage = () => {
    const lines = cart.map(item => {
      const product = products.find(p => p.slug === item.slug);

      return `${product?.name} x ${item.qty} — ${
        money((product?.price || 0) * item.qty)
      }`;
    }).join("\n");

    return `VELTRON ORDER

${lines}

TOTAL: ${money(total)}

CUSTOMER DETAILS
Name: ${customer.name}
Phone: ${customer.phone}
City: ${customer.city}
Address: ${customer.address}

Payment: Cash on Delivery`;
  };

  const checkout = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!cart.length) return;

    const message = createOrderMessage();

    const newOrder: Order = {
      message,
      total,
      name: customer.name,
      items: [...cart],
    };

    localStorage.setItem(
      "veltron-pending-order",
      JSON.stringify(newOrder)
    );

    setOrder(newOrder);
    setCartOpen(false);
  };

  const sendOrder = () => {
    if (!order) return;

    const url =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(order.message)}`;

    window.open(url, "_blank", "noopener,noreferrer");

    localStorage.removeItem(CART_KEY);
    window.dispatchEvent(new Event("veltron-cart-updated"));
    setCart([]);
  };

  // THANK YOU SCREEN
  if (order) {
    return (
      <main className="thank-you-page">
        <div className="thank-you-card">

          <p className="eyebrow">
            VELTRON · EVERY SECOND DEFINES YOU
          </p>

          <div className="thank-you-mark">✓</div>

          <h1>
            Thank You for<br />
            <i>Reaching Out to Us.</i>
          </h1>

          <p className="thank-you-copy">
            Thank you, {order.name}. We appreciate your interest
            in VELTRON. Your order details are ready to be sent
            to our team.
          </p>

          <div className="thank-you-summary">
            <p className="eyebrow">YOUR ORDER SUMMARY</p>

            {order.items.map(item => {
              const product = products.find(
                p => p.slug === item.slug
              );

              if (!product) return null;

              return (
                <div className="thank-you-item" key={item.slug}>
                  <span>{product.name} × {item.qty}</span>
                  <strong>
                    {money(product.price * item.qty)}
                  </strong>
                </div>
              );
            })}

            <div className="thank-you-total">
              <span>TOTAL · CASH ON DELIVERY</span>
              <strong>{money(order.total)}</strong>
            </div>
          </div>

          <button
            className="gold-button thank-you-whatsapp"
            onClick={sendOrder}
          >
            SEND ORDER ON WHATSAPP ↗
          </button>

          <p className="thank-you-note">
            Your order is not confirmed until you send the
            WhatsApp message and our team responds.
          </p>

          <Link href="/" className="thank-you-home">
            RETURN TO VELTRON
          </Link>

        </div>
      </main>
    );
  }

  return (
    <main>
      <div className="announcement">
        COMPLIMENTARY DELIVERY ON SELECTED ORDERS · CASH ON DELIVERY
      </div>

      <header className="nav">
        <Link href="/" className="logo">
          VELTRON<span>®</span>
        </Link>

        <nav>
          <a href="#collection">COLLECTION</a>
          <a href="#story">OUR STANDARD</a>
        </nav>

        <button
          className="bag"
          onClick={() => setCartOpen(true)}
        >
          BAG ({count})
        </button>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">THE ART OF TIME</p>

          <h1>
            EVERY SECOND<br />
            <i>DEFINES YOU.</i>
          </h1>

          <p className="hero-sub">
            A considered collection of timepieces selected
            for character, style and everyday presence.
          </p>

          <a className="gold-button" href="#collection">
            DISCOVER THE COLLECTION ↗
          </a>
        </div>

        <div className="hero-mark">
          <div className="watch-orbit">
            <div className="watch-face">
              <span>VELTRON</span>
              <b>10:10</b>
              <small>TIMELESS DESIGN</small>
            </div>
          </div>
        </div>

        <div className="hero-foot">
          <span>EST. 2026</span>
          <span>TIMELESS BY DESIGN</span>
          <span>12 SELECTED PIECES</span>
        </div>
      </section>

      <section className="intro" id="story">
        <p className="eyebrow">A NEW PERSPECTIVE ON TIME</p>
        <h2>
          Quiet confidence.<br />
          <i>Lasting presence.</i>
        </h2>
        <p>
          From everyday essentials to considered statement pieces,
          explore a selection shaped by timeless design.
        </p>
      </section>

      <section className="collection" id="collection">
        <div className="section-head">
          <div>
            <p className="eyebrow">THE VELTRON SELECTION</p>
            <h2>Curated <i>timepieces</i></h2>
          </div>
          <span>12 SELECTED MODELS</span>
        </div>

        <div className="grid">
          {products.map((p, i) => (
            <article className="card" key={p.slug}>
              <Link
                href={`/product/${p.slug}`}
                className="card-image"
              >
                <img src={p.images[0]} alt={p.name} />
                <span>{String(i + 1).padStart(2, "0")}</span>
              </Link>

              <div className="card-meta">
                <div>
                  <small>{p.brand}</small>
                  <h3>{p.name}</h3>
                  <p>{p.category}</p>
                </div>
                <strong>{money(p.price)}</strong>
              </div>

              <div className="card-actions">
                <Link href={`/product/${p.slug}`}>
                  VIEW DETAILS ↗
                </Link>

                <button
                  onClick={() => {
                    addProductToCart(p.slug);
                    setNotice(`${p.name} added to your bag.`);
                  }}
                >
                  ADD TO BAG +
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="manifesto">
        <p className="eyebrow">THE VELTRON STANDARD</p>
        <h2>
          Not just a measure<br />
          of time. <i>A mark of you.</i>
        </h2>
        <p>
          Thoughtful design. Distinctive character.
          A collection made to accompany every moment.
        </p>
      </section>

      <footer>
        <Link href="/" className="logo">
          VELTRON<span>®</span>
        </Link>
        <p>EVERY SECOND DEFINES YOU.</p>
        <div>
          <a href="#collection">COLLECTION</a>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
          >
            WHATSAPP
          </a>
        </div>
        <small>© 2026 VELTRON. ALL RIGHTS RESERVED.</small>
      </footer>

      {notice && (
        <div className="toast" role="status">
          <span>{notice}</span>
          <button onClick={() => setNotice("")}>×</button>
        </div>
      )}

      {cartOpen && (
        <div
          className="overlay"
          onClick={() => setCartOpen(false)}
        >
          <aside
            className="drawer"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="close"
              onClick={() => setCartOpen(false)}
            >
              ×
            </button>

            <p className="eyebrow">YOUR SELECTION</p>
            <h2>Your Bag <span>({count})</span></h2>

            {!cart.length ? (
              <p className="empty">
                Your bag is waiting for something timeless.
              </p>
            ) : (
              <>
                {cart.map(item => {
                  const p = products.find(
                    product => product.slug === item.slug
                  );

                  if (!p) return null;

                  return (
                    <div className="cartline" key={item.slug}>
                      <img src={p.images[0]} alt={p.name} />

                      <div className="cartline-info">
                        <b>{p.name}</b>
                        <p>{money(p.price)} each</p>
                        <strong>
                          {money(p.price * item.qty)}
                        </strong>
                      </div>

                      <div className="qty">
                        <button onClick={() => update(item.slug, -1)}>
                          −
                        </button>
                        {item.qty}
                        <button onClick={() => update(item.slug, 1)}>
                          +
                        </button>
                      </div>
                    </div>
                  );
                })}

                <h3 className="total">
                  TOTAL <span>{money(total)}</span>
                </h3>

                <p className="eyebrow">
                  DELIVERY DETAILS · CASH ON DELIVERY
                </p>

                <form onSubmit={checkout} className="checkout">
                  <input
                    placeholder="Full name"
                    autoComplete="name"
                    required
                    value={customer.name}
                    onChange={e =>
                      setCustomer({ ...customer, name: e.target.value })
                    }
                  />

                  <input
                    placeholder="Phone number"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={customer.phone}
                    onChange={e =>
                      setCustomer({ ...customer, phone: e.target.value })
                    }
                  />

                  <input
                    placeholder="City"
                    autoComplete="address-level2"
                    required
                    value={customer.city}
                    onChange={e =>
                      setCustomer({ ...customer, city: e.target.value })
                    }
                  />

                  <textarea
                    placeholder="Complete delivery address"
                    autoComplete="street-address"
                    required
                    value={customer.address}
                    onChange={e =>
                      setCustomer({ ...customer, address: e.target.value })
                    }
                  />

                  <button className="gold-button" type="submit">
                    PLACE ORDER ↗
                  </button>
                </form>
              </>
            )}
          </aside>
        </div>
      )}
    </main>
  );
}
