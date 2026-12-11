const storeEvents = [
  {
    title: "Icon block with text",
    icon: "search",
    description:
      "We think about the convenience of your choice. Our products are supplied with strict rating that should help hesitant buyers to make a decision. What's more, you can search our site if you know exactly what you are looking for or use search of different filters that will considerably simplify the search and will find suitable."
  },
  {
    title: "Delivery to all regions",
    icon: "truck",
    description:
      "We deliver our goods worldwide. No matter where you live, your order will be shipped in time and delivered right to your door or to any other location you have selected. The packages are handled with utmost care, so the ordered products will be handed to you safe and sound, just like you expect them to be."
  },
  {
    title: "The highest quality of products",
    icon: "thumb",
    description:
      "We guarantee the highest quality of the products we sell. Several decades of successful operation and millions of happy customers let us feel certain about that. Besides, all items we sell pass through quality control, so you can choose with confidence the very best products."
  }
];

const teamMembers = [
  {
    name: "John Doe",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=500&fit=crop&crop=faces",
    description:
      "Senior salesman with 15 years of experience. He knows everything about all the products we offer."
  },
  {
    name: "Jessica Priston",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&h=500&fit=crop&crop=faces",
    description:
      "Mega positive shop assistant always ready to help you make the right choice and make sure you get what you need."
  },
  {
    name: "Sam Kornstein",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&h=500&fit=crop&crop=faces",
    description:
      "Wholesale manager. Contact him if you want to buy a batch of the products we offer at our store."
  },
  {
    name: "Edna Barton",
    image:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=500&h=500&fit=crop&crop=faces",
    description:
      "Quality control manager. Her mission is to check the products we ship and select quality items for you."
  }
];

function EventIcon({ type }) {
  if (type === "search") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="20" cy="20" r="10.5" />
        <path d="m28 28 9 9" />
      </svg>
    );
  }

  if (type === "truck") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M5 13h23v20H5z" />
        <path d="M28 20h8l7 8v5H28z" />
        <circle cx="14" cy="35" r="4" />
        <circle cx="36" cy="35" r="4" />
        <path d="M33 20v8h10" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M17 22 25 8c1.5-2.5 5-1.2 4.5 1.7L28 20h9c3 0 4.5 2.2 3.7 5l-4 14H18z" />
      <path d="M9 22h8v17H9z" />
    </svg>
  );
}

export default function About() {
  return (
    <main className="about-page">
      <div className="about-intro">
        <h1>ABOUT US</h1>
        <h2>Catering to your requirements, handling your needs with care</h2>
        <p>
          Our store is more than just another average online retailer. We sell
          not only top quality products, but give our customers a positive
          online shopping experience. Forget about struggling to do everything
          at once: taking care of the family, running your business, walking
          your dog, cleaning the house, doing the shopping, etc. Purchase the
          goods you need with ease and order them. Let us see what you need and
          just in a few clicks or taps, depending on the device you use to
          access the Internet. We work to make your life more enjoyable.
        </p>
      </div>

      <section className="about-events">
        <h2 className="about-section-title">Store events</h2>
        <div className="about-event-grid">
          {storeEvents.map((event) => (
            <article className="about-event-card" key={event.title}>
              <div className="about-event-icon">
                <EventIcon type={event.icon} />
              </div>
              <h3>{event.title}</h3>
              <p>{event.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-team">
        <h2 className="about-section-title">Our team</h2>
        <div className="about-team-grid">
          {teamMembers.map((member) => (
            <article className="about-team-card" key={member.name}>
              <img src={member.image} alt={member.name} loading="lazy" />
              <h3>{member.name}</h3>
              <p>{member.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-testimonials">
        <h2 className="about-section-title">Testimonials</h2>
        <blockquote>
          <p>
            Guys, you rock! Made a purchase at your store recently. The order
            has been shipped and delivered on time. The quality is superb! The
            price is quite reasonable. Told all my friends about your excellent
            service and the variety of choice. I think I’ll be your loyal
            customer in future as well. I wish your store many more years of
            prosperity.
          </p>
          <cite>— Mary Taba</cite>
        </blockquote>
        <blockquote>
          <p>
            Thank you again and again! I have experienced the fastest support
            ever. My order arrived on my door step the following day. Your team
            is always friendly and very helpful. You managed to exceed my
            expectations!
          </p>
          <cite>— Virginia Ubert</cite>
        </blockquote>
      </section>
    </main>
  );
}