import { renderToStaticMarkup } from "react-dom/server";
import { menu, type MenuGroup } from "./data/menu";
import { store } from "./data/store";
import { CategoryDrawing, HeroDrawing, Icon, Waffle } from "./Art";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;
const descriptions = {
  "waffle-wich": "Belgian chocolate, berry fillings & more.",
  "waffle-cakes": "Choose regular or double layer.",
  "mini-pancakes": "Little pancakes, from Belgian chocolate to pista kunafa.",
  popsicles: "Chocolate-dipped treats on a stick.",
  bowls: "Brownie and waffle bowls with your favourite toppings.",
};
function BrandLogo() {
  return (
    <img
      className="brand"
      src="./assets/brand.webp"
      width="144"
      height="105"
      alt="Wafflicious — Delicious"
    />
  );
}
function Intro() {
  return (
    <div
      id="intro"
      hidden
      role="dialog"
      aria-modal="true"
      aria-label="Wafflicious opening animation"
    >
      <button id="skip" type="button">
        Skip to menu
      </button>
      <div className="intro-stage">
        <svg
          aria-hidden="true"
          className="intro-waffle"
          viewBox="-143 -145 286 290"
        >
          <Waffle prefix="intro" />
        </svg>
        <div className="intro-logo">
          <BrandLogo />
        </div>
      </div>
    </div>
  );
}
function Header() {
  return (
    <header id="top">
      <div className="wrap header">
        <a className="home" href="#top" aria-label="Wafflicious home">
          <BrandLogo />
        </a>
        <nav aria-label="Main navigation">
          <a className="menu-link" href="#menu">
            <Icon name="book" />
            Menu
          </a>
          <a href="#gallery">Gallery</a>
          <a href="#story" className="story-link">
            Our story
          </a>
          <a className="store-link" href="#visit">
            <Icon name="pin" />
            <span>Visit us</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
function MenuNav() {
  return (
    <div className="nav-shell">
      <nav className="wrap categories" aria-label="Menu categories">
        {menu.map((g, i) => (
          <a
            key={g.id}
            href={"#" + g.id}
            data-category={g.id}
            aria-current={i === 0 ? "location" : undefined}
          >
            <Icon name={g.id} />
            {g.title}
          </a>
        ))}
      </nav>
    </div>
  );
}
function MenuSection({ group }: { group: MenuGroup }) {
  const { id, title, items } = group;
  const [a, b] =
    id === "waffle-cakes"
      ? ["Regular", "Double layer"]
      : ["Without ice cream", "With ice cream"];
  return (
    <section
      id={id}
      className={"menu-section theme-" + id}
      aria-labelledby={id + "-name"}
    >
      <div className="category-card">
        <div className="category-copy">
          <span className="count">{items.length} items</span>
          <h2 id={id + "-name"}>{title}</h2>
          <p>{descriptions[id]}</p>
        </div>
        <CategoryDrawing kind={id} />
        <div className="perforation" />
      </div>
      <table aria-label={title + " prices in Indian rupees"}>
        <colgroup>
          <col className="name-col" />
          <col className="price-col" />
          <col className="price-col" />
        </colgroup>
        <thead>
          <tr>
            <th scope="col">Flavour</th>
            <th scope="col">{a}</th>
            <th scope="col">{b}</th>
          </tr>
        </thead>
        <tbody>
          {items.map(([name, first, second]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>
                <span>₹{first}</span>
              </td>
              <td>
                <span>₹{second}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
function Gallery() {
  return (
    <section id="gallery" className="gallery-section wrap">
      <h2>
        Dessert gallery<span>.</span>
      </h2>
      <div className="gallery-grid">
        {store.gallery.map((photo) => (
          <a key={photo.file} href={"#" + photo.target}>
            <span className="photo-mat">
              <img
                width="110"
                height="110"
                loading="lazy"
                src={"./assets/" + photo.file}
                alt={photo.alt}
              />
            </span>
            <strong>{photo.title}</strong>
          </a>
        ))}
      </div>
    </section>
  );
}
function Story() {
  return (
    <section id="story" className="story">
      <div className="wrap story-grid">
        <figure>
          <img
            src="./assets/counter.webp"
            alt="The illuminated Wafflicious counter and waffle sign in Kalwa"
            loading="lazy"
            width="1150"
            height="863"
          />
        </figure>
        <div className="story-copy">
          <h2>
            Our story<span>.</span>
          </h2>
          <p>
            We believe in quality, not shortcuts — our waffles are made with
            imported ingredients to be crispy, tasty, and memorable, all while
            giving you great value for money.
          </p>
          <p>
            Love it? Tell others. Not satisfied? Tell us — we're here to perfect
            it.
          </p>
        </div>
      </div>
    </section>
  );
}
function Delivery() {
  return (
    <div className="delivery">
      <span>Available on</span>
      {store.delivery.map((p) =>
        p.url ? (
          <a
            key={p.name}
            href={p.url}
            {...external}
            className={p.name.toLowerCase()}
          >
            {p.name}
          </a>
        ) : (
          <b key={p.name} className={p.name.toLowerCase()}>
            {p.name}
          </b>
        ),
      )}
    </div>
  );
}
function ContactLinks() {
  return (
    <div className="contact-list">
      {store.people.map((p) => (
        <a key={p.tel} href={p.tel}>
          <span>{p.name}</span>
          <strong>{p.number}</strong>
        </a>
      ))}
    </div>
  );
}
function Visit() {
  return (
    <div className="wrap info-grid">
      <section id="catering" className="catering">
        <h2>
          Parties &amp; catering<span>.</span>
        </h2>
        <p>
          We cater to birthday parties, kitty parties, and all types of special
          functions.
        </p>
        <a className="button" href={store.people[0].tel}>
          <Icon name="phone" />
          Enquire about a booking
        </a>
        <h3>Contact &amp; bookings</h3>
        <ContactLinks />
      </section>
      <section id="visit" className="visit">
        <div className="visit-text">
          <h2>
            Visit our store<span>.</span>
          </h2>
          <address>{store.address}</address>
          <a className="button" href={store.maps} {...external}>
            <Icon name="pin" />
            Get directions
          </a>
          <a className="social" href={store.instagram} {...external}>
            <Icon name="instagram" />
            {store.handle}
          </a>
          <Delivery />
        </div>
        <img
          src="./assets/shop.webp"
          width="675"
          height="900"
          loading="lazy"
          alt="Wafflicious storefront at Chandra Bhaga Park"
        />
      </section>
    </div>
  );
}
function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <a href="#top" aria-label="Wafflicious, back to top">
              <BrandLogo />
            </a>
          </div>
          <div>
            <h3>Find us</h3>
            <address>{store.address}</address>
          </div>
          <div>
            <h3>Get in touch</h3>
            <ContactLinks />
          </div>
          <div>
            <h3>Social &amp; delivery</h3>
            <a className="social" href={store.instagram} {...external}>
              <Icon name="instagram" />
              {store.handle}
            </a>
            <Delivery />
          </div>
        </div>
        <p className="copyright">© {new Date().getFullYear()} Wafflicious.</p>
        <p className="developer-credit">
  Made with <span aria-label="love">♥</span> by{" "}
  <a
    href="https://www.linkedin.com/in/divesh-shetty-049949214/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Divesh Shetty on LinkedIn"
  >
    Divesh Shetty
  </a>
</p>
      </div>
    </footer>
  );
}
function Page() {
  return (
    <>
      <Intro />
      <div id="site">
        <a href="#menu" className="skip-content">
          Skip to menu
        </a>
        <Header />
        <main>
          <section id="menu" className="menu-cover">
            <div className="wrap cover-inner">
              <div className="cover-copy">
                <span className="locale">
                  <Icon name="pin" />
                  Kalwa, Thane
                </span>
                <h1>
                  <span>The dessert</span> <em>menu.</em>
                </h1>
                <p>Fresh. Crispy. Delicious.</p>
              </div>
              <HeroDrawing />
            </div>
            <div className="scallops" />
          </section>
          <MenuNav />
          <div className="menu-body wrap">
            {menu.map((group) => (
              <MenuSection key={group.id} group={group} />
            ))}
          </div>
          <Gallery />
          <Story />
          <Visit />
        </main>
        <Footer />
      </div>
    </>
  );
}
export function renderPage() {
  return renderToStaticMarkup(<Page />);
}
export const structuredData = {
  "@context": "https://schema.org",
  "@type": "FoodEstablishment",
  name: store.name,
  servesCuisine: "Desserts",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Shop No. 8, Chandra Bhaga Park, Near Parsik Cafe, Parsik Nagar, Kalwa West",
    addressLocality: "Thane",
    addressRegion: "Maharashtra",
    postalCode: "400605",
    addressCountry: "IN",
  },
  telephone: store.people.map((p) => p.tel.slice(4)),
  hasMap: store.maps,
  sameAs: [store.instagram],
  hasMenu: {
    "@type": "Menu",
    name: "Wafflicious dessert menu",
    hasMenuSection: menu.map((g) => ({
      "@type": "MenuSection",
      name: g.title,
      hasMenuItem: g.items.map(([name, a, b]) => ({
        "@type": "MenuItem",
        name,
        offers: [a, b].map((price, i) => ({
          "@type": "Offer",
          name: (g.id === "waffle-cakes"
            ? ["Regular", "Double layer"]
            : ["Without ice cream", "With ice cream"])[i],
          price,
          priceCurrency: "INR",
        })),
      })),
    })),
  },
};
