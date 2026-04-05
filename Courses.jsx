const courses = [
  {
    title: "Cybersecurity",
    desc: "Learn how to secure systems, networks, and data from cyber threats using modern tools and techniques.",
    icon: "🔐"
  },
  {
    title: "Digital Marketing",
    desc: "Master SEO, social media, and advertising strategies to grow online businesses effectively.",
    icon: "📢"
  },
  {
    title: "Web Development",
    desc: "Build fast, responsive and modern websites using latest technologies like React and Node.",
    icon: "💻"
  },
  {
    title: "UI/UX Design",
    desc: "Design clean and user-friendly interfaces that enhance user experience and engagement.",
    icon: "🎨"
  },
  {
    title: "SEO",
    desc: "Optimize websites to rank higher on search engines and drive organic traffic.",
    icon: "📈"
  },
  {
    title: "Shopify",
    desc: "Create and manage powerful eCommerce stores with Shopify and modern tools.",
    icon: "🛒"
  },
  {
    title: "Graphics",
    desc: "Create stunning visual designs including logos, banners, and marketing creatives.",
    icon: "🖌️"
  },
  {
    title: "Meta Ads",
    desc: "Run high-performing Facebook and Instagram ad campaigns for better conversions.",
    icon: "📊"
  }
];

export default function Courses() {
  return (
    <div className="courses-wrapper">

      {/* LEFT SIDE */}
      <div className="courses-left">
        <h1>Our Courses</h1>
        <p className="tagline">
          Learn in-demand skills and boost your career with industry-level training.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="courses-grid">
        {courses.map((course, i) => (
          <div className="course-card" key={i}>
            <div className="icon">{course.icon}</div>
            <h3>{course.title}</h3>
            <p>{course.desc}</p>
          </div>
        ))}
      </div>

    </div>
  );
}