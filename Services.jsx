const services = [
  {
    title: "Web Development",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    desc: "We build fast, responsive, and modern websites using latest technologies to grow your business online."
  },
  {
    title: "UI/UX Design",
    img: "https://images.unsplash.com/photo-1559028012-481c04fa702d",
    desc: "Creating user-friendly and visually appealing designs that enhance user experience and engagement."
  },
  {
    title: "Digital Marketing",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
    desc: "Boost your brand visibility with strategic digital marketing and social media campaigns."
  },
  {
    title: "SEO",
    img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    desc: "Improve your website ranking on search engines and attract more organic traffic."
  },
  {
    title: "Graphics Design",
    img: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e",
    desc: "Creative designs including logos, banners, and branding materials for your business identity."
  },
  {
    title: "Shopify",
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d",
    desc: "Build and manage powerful eCommerce stores with Shopify to increase your online sales."
  },
  {
    title: "Meta Ads",
    img: "https://images.unsplash.com/photo-1611162616475-46b635cb6868",
    desc: "Run high-converting Facebook and Instagram ads to reach your target audience effectively."
  },
  {
    title: "Cybersecurity",
    img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b",
    desc: "Protect your systems and data with advanced cybersecurity solutions and threat prevention."
  }
];

export default function Services() {
  return (
    <div className="services-page">
      <h1>Our Services</h1>

      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <img src={service.img} alt={service.title} />
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}