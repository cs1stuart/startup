import { Blog } from "@/types/blog";

const blogData: Blog[] = [
  {
    id: 1,
    title: "Best UI components for modern websites",
    paragraph:
      "Explore how we've empowered businesses with innovative tech solutions and modern UI systems.",
    image: "/images/blog/blog-01.jpg",
    author: {
      name: "Samuyl Joshi",
      image: "/images/blog/author-03.png",
      designation: "Graphic Designer",
    },
    tags: ["creative"],
    publishDate: "2025",
  },
  {
    id: 2,
    title: "9 simple ways to improve your design skills",
    paragraph:
      "Transforming ideas into digital excellence with practical design strategies for startups.",
    image: "/images/blog/blog-02.jpg",
    author: {
      name: "Musharof Chy",
      image: "/images/blog/author-02.png",
      designation: "Content Writer",
    },
    tags: ["computer"],
    publishDate: "2025",
  },
  {
    id: 3,
    title: "Tips to quickly improve your coding speed.",
    paragraph:
      "Explore how modern development workflows help teams ship products faster with clean, scalable code.",
    image: "/images/blog/blog-03.jpg",
    author: {
      name: "Lethium Deo",
      image: "/images/blog/author-03.png",
      designation: "Graphic Designer",
    },
    tags: ["design"],
    publishDate: "2025",
  },
  {
    id: 4,
    title: "Empowering Businesses with Cutting-Edge IT",
    paragraph:
      "Explore how we've empowered businesses with innovative tech solutions built for growth.",
    image: "/images/blog/post-01.jpg",
    author: {
      name: "Jordan Walk",
      image: "/images/blog/author-02.png",
      designation: "Product Designer",
    },
    tags: ["technology"],
    publishDate: "2025",
  },
  {
    id: 5,
    title: "Driving Success Through Technology",
    paragraph:
      "Discover strategies that help teams scale faster with smart automation and cloud-first architecture.",
    image: "/images/blog/post-02.jpg",
    author: {
      name: "Sarah Khan",
      image: "/images/blog/author-03.png",
      designation: "Tech Lead",
    },
    tags: ["saas"],
    publishDate: "2025",
  },
  {
    id: 6,
    title: "Transforming Ideas Into Digital Excellence",
    paragraph:
      "Learn how product-led companies turn bold ideas into polished digital experiences users love.",
    image: "/images/blog/post-03.jpg",
    author: {
      name: "Alex Morgan",
      image: "/images/blog/author-02.png",
      designation: "UX Strategist",
    },
    tags: ["product"],
    publishDate: "2025",
  },
];
export default blogData;
