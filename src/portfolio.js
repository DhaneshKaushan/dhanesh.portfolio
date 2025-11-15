import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import {
  Github,
  Linkedin,
  Twitter,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Code,
  Database,
  Palette,
  Zap,
  Globe,
  Server,
} from "lucide-react";
import profile from "./assets/PM.jpeg";
import emailjs from "@emailjs/browser";

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [currentProject, setCurrentProject] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isProjectChanging, setIsProjectChanging] = useState(false);

  // Portfolio data
  const portfolioData = {
    name: "Dhanesh Kaushan",
    tagline: "Full Stack Developer & Devops Enthusiast",
    description:
      "Passionate about creating beautiful, functional web experiences that make a difference. Specializing in modern web technologies and user-centered design.",
    about: {
      image: profile,
      bio: "I’m a Computer Science graduate and full-stack developer who enjoys building scalable web applications. I love solving complex problems and turning ideas into elegant solutions. When I’m not coding, you’ll find me exploring new technologies, contributing to open source, or enjoying a good cup of coffee.",
      social: [
        {
          icon: <Github size={24} />,
          link: "https://github.com/DhaneshKaushan",
          label: "GitHub",
        },
        {
          icon: <Linkedin size={24} />,
          link: "https://www.linkedin.com/in/dhaneshkaushan/",
          label: "LinkedIn",
        },
        { icon: <Twitter size={24} />, link: "#", label: "Twitter" },
        {
          icon: <Mail size={24} />,
          link: "mailto:dhaneshkaushan@gmail.com",
          label: "Email",
        },
      ],
    },
    skills: [
      {
        category: "Frontend Development",
        icon: <Code size={32} />,
        color: "from-blue-500 to-cyan-500",
        skills: [
          "React",
          "Next.js",
          "JavaScript",
          "Tailwind CSS",
          "Vite",
          "HTML5/CSS3",
          "Bootstrap",
          "TypeScript",
        ],
      },
      {
        category: "Backend Development",
        icon: <Server size={32} />,
        color: "from-purple-500 to-pink-500",
        skills: [
          "Node.js",
          "Express",
          "Python",
          "Java",
          "PHP",
          "Spring Boot",
          "RabbitMQ",
          "C / C++",
        ],
      },
      {
        category: "UI/UX Design",
        icon: <Palette size={32} />,
        color: "from-orange-500 to-red-500",
        skills: [
          "Figma",
          "Material UI",
          "Responsive Design",
          "daisyUI",
          "Flowbite",
          "Wireframing",
        ],
      },
      {
        category: "DevOps & Tools",
        icon: <Zap size={32} />,
        color: "from-green-500 to-emerald-500",
        skills: [
          "Git",
          "GitHub",
          "Docker",
          "CI/CD",
          "Linux",
          "Postman",
          "Swagger",
          "Jira",
        ],
      },
      {
        category: "Database Management",
        icon: <Database size={32} />,
        color: "from-indigo-500 to-purple-500",
        skills: ["MySQL", "PostgreSQL", "MongoDB"],
      },
      {
        category: "Web Technologies",
        icon: <Globe size={32} />,
        color: "from-teal-500 to-blue-500",
        skills: ["REST APIs", "OAuth", "JWT", "Microservices", "HTTP/HTTPS"],
      },
    ],
    projects: [
      {
        title: "Lafresca ",
        description:
          "Full-stack cafe management application with multi-role operations, including order processing, inventory control, and branch-level administration.",
        image:
          "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80",
        technologies: [
          "React",
          "TypeScript",
          "MongoDB",
          "Spring Boot",
          "Tailwind CSS",
        ],
        github: "https://github.com/DhaneshKaushan",
        gradient: "from-blue-500 to-purple-600",
      },
      {
        title: "Healthcare SaaS",
        description:
          "A modern healthcare application connecting patients with healthcare providers, managing appointments, and maintaining health records securely.",
        image:
          "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
        technologies: [
          "Node.js",
          "Express",
          "React",
          "Tailwind CSS",
          "RabbitMQ",
          "MongoDB",
          "Microservices",
        ],
        github: "https://github.com/DhaneshKaushan",
        gradient: "from-purple-500 to-pink-600",
      },
      {
        title: "C & A Indoor net",
        description:
          "Web-based platform combining a net reservation system and e-commerce solution for C&A Indoor Cricket Stadium operations and shop management.",
        image:
          "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&q=80",
        technologies: [
          "PHP",
          "MySQL",
          "HTML",
          "CSS",
          "JavaScript",
          "Ajax",
          "jQuery",
          "Python",
          "MVC",
        ],
        github: "https://github.com/DhaneshKaushan",
        gradient: "from-orange-500 to-red-600",
      },
      {
        title: "Travel World",
        description:
          "A scalable travel booking solution featuring tour management, user reviews, and secure authentication, designed for fast, seamless user experiences.",
        image:
          "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80",
        technologies: ["Node.js", "Express", "React", "MongoDB"],
        github: "https://github.com/DhaneshKaushan/TravelWorld-MERN.git",
        gradient: "from-green-500 to-teal-600",
      },
    ],
  };

  const scrollToSection = (section) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleProjectNav = (direction) => {
    setIsProjectChanging(true);
    setTimeout(() => {
      if (direction === "next") {
        setCurrentProject((prev) => (prev + 1) % portfolioData.projects.length);
      } else {
        setCurrentProject(
          (prev) =>
            (prev - 1 + portfolioData.projects.length) %
            portfolioData.projects.length
        );
      }
      setTimeout(() => setIsProjectChanging(false), 50);
    }, 300);
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload

    emailjs
      .send(
        process.env.REACT_APP_EMAILJS_SERVICE_ID,
        process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        process.env.REACT_APP_EMAILJS_PUBLIC_KEY
      )
      .then(
        (result) => {
          console.log("Email sent successfully:", result.text);
          Swal.fire({
            icon: "success",
            title: "Email sent successfully!",
            showConfirmButton: false,
            timer: 2700,
          });
          setFormData({ name: "", email: "", message: "" });
        },
        (error) => {
          console.error("Error sending email:", error.text);
          Swal.fire({
            icon: "error",
            title: "Error sending email.",
            text: "Please try again later.",
            confirmButtonText: "OK",
          });
        }
      );
  };

  

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    ["home", "about", "skills", "projects", "contact"].forEach((section) => {
      const element = document.getElementById(section);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const project = portfolioData.projects[currentProject];

  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen">
      {/* Enhanced Navigation */}
      <nav className="fixed top-0 w-full bg-gray-900/80 backdrop-blur-md border-b border-gray-800/50 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">
              <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                {portfolioData.name.split(" ")[0]}
              </span>
            </h1>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-1 bg-gray-800/50 rounded-full px-2 py-2">
              {["home", "about", "skills", "projects", "contact"].map(
                (section) => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className={`capitalize px-6 py-2 rounded-full transition-all duration-300 ${
                      activeSection === section
                        ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                        : "text-gray-400 hover:text-gray-200 hover:bg-gray-700/50"
                    }`}
                  >
                    {section}
                  </button>
                )
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-400 p-2 hover:bg-gray-800 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-2 animate-in">
              {["home", "about", "skills", "projects", "contact"].map(
                (section) => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className={`block w-full text-left capitalize py-3 px-4 rounded-lg transition-all ${
                      activeSection === section
                        ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                        : "text-gray-400 hover:bg-gray-800"
                    }`}
                  >
                    {section}
                  </button>
                )
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="min-h-screen flex items-center pt-20 px-6">
        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-5xl md:text-7xl font-bold leading-tight">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-pulse">
                {portfolioData.name}
              </span>
            </h2>
            <p className="text-2xl md:text-3xl text-blue-400 font-semibold">
              {portfolioData.tagline}
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              {portfolioData.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollToSection("projects")}
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-2xl"
              >
                View Projects
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="px-8 py-4 border-2 border-gray-700 rounded-xl font-semibold hover:border-blue-500 hover:text-blue-400 transition-all hover:bg-gray-800"
              >
                Contact Me
              </button>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur-3xl opacity-40 animate-pulse"></div>
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=600&fit=crop"
                alt="Developer workspace"
                className="relative rounded-3xl shadow-2xl w-full max-w-lg transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center px-6 py-20">
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="text-5xl font-bold mb-16 text-center">
            About{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="flex justify-center">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl blur-2xl opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                <img
                  src={portfolioData.about.image}
                  alt={portfolioData.name}
                  className="relative rounded-3xl shadow-2xl w-full max-w-md transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
            <div className="space-y-8">
              <p className="text-gray-300 text-lg leading-relaxed">
                {portfolioData.about.bio}
              </p>
              <div>
                <h3 className="text-2xl font-semibold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  Connect with me
                </h3>
                <div className="flex flex-wrap gap-4">
                  {portfolioData.about.social.map((social, index) => (
                    <a
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 bg-gray-800 rounded-xl hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 transition-all transform hover:scale-110 hover:shadow-lg"
                      aria-label={social.label}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="min-h-screen flex items-center px-6 py-20 bg-gray-950/50"
      >
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="text-5xl font-bold mb-16 text-center">
            My{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioData.skills.map((skillGroup, index) => (
              <div
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-gray-600 transition-all duration-300 hover:transform hover:scale-105 group"
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-r ${skillGroup.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  {skillGroup.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-100">
                  {skillGroup.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 bg-gray-900/70 text-gray-300 rounded-lg text-sm border border-gray-700 hover:border-blue-500 hover:text-blue-400 transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Projects Section */}
      <section
        id="projects"
        className="min-h-screen flex items-center px-6 py-20"
      >
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="text-5xl font-bold mb-16 text-center">
            Featured{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <div className="relative">
            {/* Project Card */}
            <div
              className={`transition-all duration-300 ${
                isProjectChanging
                  ? "opacity-0 scale-95"
                  : "opacity-100 scale-100"
              }`}
            >
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl overflow-hidden shadow-2xl border border-gray-700/50">
                <div className="grid lg:grid-cols-5 gap-0">
                  {/* Image Section - Takes more space */}
                  <div className="lg:col-span-3 relative group">
                    <div className="relative h-80 lg:h-full overflow-hidden">
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-500`}
                      ></div>
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent"></div>

                      {/* Floating project number */}
                      <div className="absolute top-6 right-6 w-16 h-16 bg-gray-900/80 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-gray-700">
                        <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                          {(currentProject + 1).toString().padStart(2, "0")}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="lg:col-span-2 p-8 lg:p-10 flex flex-col justify-between">
                    <div className="space-y-6">
                      <div>
                        <div className="inline-block px-4 py-1 bg-gray-700/50 rounded-full text-sm text-gray-400 mb-4">
                          Project {currentProject + 1} of{" "}
                          {portfolioData.projects.length}
                        </div>
                        <h3
                          className={`text-4xl font-bold mb-4 bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`}
                        >
                          {project.title}
                        </h3>
                      </div>

                      <p className="text-gray-300 text-lg leading-relaxed">
                        {project.description}
                      </p>

                      <div>
                        <h4 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">
                          Tech Stack
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, index) => (
                            <span
                              key={index}
                              className={`px-4 py-2 bg-gradient-to-r ${project.gradient} bg-opacity-10 text-transparent bg-clip-text font-semibold rounded-xl border border-gray-700 hover:scale-105 transition-transform`}
                              style={{
                                background: `linear-gradient(to right, var(--tw-gradient-stops))`,
                                WebkitBackgroundClip: "text",
                                color: "transparent",
                              }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r ${project.gradient} rounded-xl font-semibold transition-all transform hover:scale-105 hover:shadow-2xl mt-6 w-full`}
                    >
                      <Github size={20} />
                      <span>View Repository</span>
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={() => handleProjectNav("prev")}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 p-4 bg-gray-800/90 backdrop-blur-sm rounded-full hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 transition-all shadow-xl hover:scale-110 border border-gray-700"
              aria-label="Previous project"
            >
              <ChevronLeft size={28} />
            </button>
            <button
              onClick={() => handleProjectNav("next")}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 p-4 bg-gray-800/90 backdrop-blur-sm rounded-full hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 transition-all shadow-xl hover:scale-110 border border-gray-700"
              aria-label="Next project"
            >
              <ChevronRight size={28} />
            </button>

            {/* Project Indicators */}
            <div className="flex justify-center mt-10 space-x-3">
              {portfolioData.projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setIsProjectChanging(true);
                    setTimeout(() => {
                      setCurrentProject(index);
                      setTimeout(() => setIsProjectChanging(false), 50);
                    }, 300);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentProject
                      ? "bg-gradient-to-r from-blue-500 to-purple-600 w-12"
                      : "bg-gray-700 hover:bg-gray-600 w-2"
                  }`}
                  aria-label={`Go to project ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex items-center px-6 py-20 bg-gray-950/50"
      >
        <div className="max-w-5xl mx-auto w-full">
          <h2 className="text-5xl font-bold mb-16 text-center">
            Get in{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <h3 className="text-3xl font-semibold mb-6">
                Let's work together
              </h3>
              <p className="text-gray-400 text-lg leading-relaxed">
                I'm always interested in hearing about new projects and
                opportunities. Whether you have a question or just want to say
                hi, feel free to reach out!
              </p>
              <div className="space-y-5">
                <div className="flex items-center space-x-4 text-gray-400 hover:text-blue-400 transition-colors group">
                  <div className="p-3 bg-gray-800 rounded-xl group-hover:bg-blue-500 transition-colors">
                    <Mail size={24} />
                  </div>
                  <span className="text-lg">dhaneshkaushan@gmail.com</span>
                </div>
                <div className="flex items-center space-x-4 text-gray-400 hover:text-blue-400 transition-colors group">
                  <div className="p-3 bg-gray-800 rounded-xl group-hover:bg-blue-500 transition-colors">
                    <Phone size={24} />
                  </div>
                  <span className="text-lg">+94 (70) 222-4564</span>
                </div>
                <div className="flex items-center space-x-4 text-gray-400 hover:text-blue-400 transition-colors group">
                  <div className="p-3 bg-gray-800 rounded-xl group-hover:bg-blue-500 transition-colors">
                    <MapPin size={24} />
                  </div>
                  <span className="text-lg">Colombo, Sri Lanka</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-400 uppercase tracking-wider">
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-5 py-4 bg-gray-800 border border-gray-700 rounded-xl focus:outline-none focus:border-blue-500 transition-colors text-gray-100"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-400 uppercase tracking-wider">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-5 py-4 bg-gray-800 border border-gray-700 rounded-xl focus:outline-none focus:border-blue-500 transition-colors text-gray-100"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-400 uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-5 py-4 bg-gray-800 border border-gray-700 rounded-xl focus:outline-none focus:border-blue-500 transition-colors h-40 resize-none text-gray-100"
                  placeholder="Your message..."
                />
              </div>
              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-2xl"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 px-6">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>&copy; 2025 {portfolioData.name}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
