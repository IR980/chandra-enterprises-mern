import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import {
  FaLeaf,
  FaTruck,
  FaWarehouse,
  FaUsers,
  FaAward,
  FaGlobeAsia,
  FaBoxOpen,
  FaHandshake,
  FaCheckCircle,
  FaArrowRight,
  FaWhatsapp,
} from "react-icons/fa";

const features = [
  {
    icon: <FaLeaf />,
    title: "Premium Agricultural Products",
    description:
      "We offer carefully selected agricultural products, including quality bananas and mushroom products.",
  },
  {
    icon: <FaTruck />,
    title: "Reliable Logistics Network",
    description:
      "Transportation and logistics support designed for dependable product delivery.",
  },
  {
    icon: <FaWarehouse />,
    title: "Storage & Handling",
    description:
      "Storage and handling facilities that help maintain product quality throughout the supply chain.",
  },
  {
    icon: <FaGlobeAsia />,
    title: "Wholesale Supply",
    description:
      "A supply network serving wholesalers, distributors, retailers and commercial buyers.",
  },
];

const stats = [
  {
    number: "2020",
    title: "Established",
  },
  {
    number: "120+",
    title: "Happy Clients",
  },
  {
    number: "500T",
    title: "Storage Capacity",
  },
  {
    number: "20+",
    title: "Cities Served",
  },
];

const products = [
  {
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=900",
    title: "Banana Products",
    description:
      "Quality banana supply for wholesalers, distributors, retailers and commercial buyers.",
    tag: "Fresh Agricultural Produce",
  },
  {
    image: "https://images.unsplash.com/photo-1504545102780-26774c1bb073?w=900",
    title: "Mushroom Products",
    description:
      "Mushroom product offerings for retailers, food businesses, wholesalers and bulk buyers.",
    tag: "Mushroom Collection",
  },
];

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* ================= HERO SECTION ================= */}

      <section className="relative py-12 md:py-20 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-green-500/10 blur-3xl rounded-full pointer-events-none" />

        <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-500/10 blur-3xl rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="inline-block bg-yellow-100 text-yellow-700 px-5 py-2 rounded-full text-sm font-semibold mb-5">
              About Chandra Enterprises
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
              Delivering Quality
              <span className="text-green-400 mt-3">
                From Farm to Business
              </span>
            </h1>

            <p className="mt-3 max-w-4xl mx-auto text-gray-300 leading-relaxed text-base md:text-lg">
              Chandra Enterprises is an agricultural products, wholesale supply
              and logistics business established in 2020. We focus on supplying
              quality banana and mushroom products while supporting customers
              with professional packaging, storage and transportation solutions.
              Our goal is to build reliable supply relationships with
              wholesalers, distributors, retailers and commercial buyers.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mt-5">
              <div className="flex items-center gap-2 text-gray-300">
                <FaCheckCircle className="text-green-400" />
                Quality Products
              </div>

              <div className="flex items-center gap-2 text-gray-300">
                <FaCheckCircle className="text-green-400" />
                Wholesale Supply
              </div>

              <div className="flex items-center gap-2 text-gray-300">
                <FaCheckCircle className="text-green-400" />
                Reliable Logistics
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
              <button
                onClick={() => navigate("/products")}
                className="bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-3 rounded-2xl font-bold transition-all duration-300 hover:scale-105 cursor-pointer"
              >
                Explore Our Products
                <FaArrowRight className="inline ml-2" />
              </button>

              <a
                href="https://wa.me/919694578476"
                target="_blank"
                rel="noreferrer"
                className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 cursor-pointer"
              >
                <FaWhatsapp className="inline mr-2" />
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= COMPANY STORY ================= */}

      <section className="py-2 md:py-4">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9 }}
              viewport={{ once: true }}
            >
              <div className="inline-block bg-yellow-500/10 text-yellow-400 px-4 py-2 rounded-full text-sm font-semibold border border-yellow-500/20">
                Our Company Story
              </div>

              <h2 className="mt-3 text-2xl md:text-3xl font-extrabold leading-tight">
                Building Trust Through
                <span className=" text-green-400 mt-2">
                  Quality & Service
                </span>
              </h2>

              <p className="mt-6 text-gray-400 leading-relaxed text-lg">
                Founded in 2020 by Subhash Chandra, Chandra Enterprises started
                with a vision to provide quality bananas and professional
                logistics services to wholesalers, retailers and distributors.
              </p>

              <p className="mt-5 text-gray-400 leading-relaxed text-lg">
                Over time, the business has expanded its product catalogue to
                include mushroom products alongside its banana supply
                operations. We continue to focus on product quality, careful
                handling, packaging and dependable supply services.
              </p>

              <p className="mt-5 text-gray-400 leading-relaxed text-lg">
                Our approach is based on customer satisfaction, transparent
                business relationships and efficient coordination throughout the
                supply chain.
              </p>

              <button
                onClick={() => navigate("/inquiry")}
                className="mt-8 bg-yellow-400 hover:bg-yellow-500 text-black px-7 py-4 rounded-xl font-semibold transition-all duration-300"
              >
                Get in Touch
                <FaArrowRight className="inline ml-2" />
              </button>
            </motion.div>

            {/* COMPANY STATS */}

            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-linear-to-br from-green-500 to-yellow-500 p-0.5 rounded-[40px]">
                <div className="bg-black rounded-[40px] p-6 md:p-8">
                  <div className="grid grid-cols-2 gap-4">
                    {stats.map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.6,
                          delay: index * 0.15,
                        }}
                        viewport={{ once: true }}
                        className="bg-white/5 border border-white/10 rounded-3xl p-6 text-center hover:bg-white/10 transition"
                      >
                        <h3 className="text-3xl md:text-4xl font-extrabold text-yellow-400">
                          {item.number}
                        </h3>

                        <p className="mt-3 text-gray-400 text-sm md:text-base">
                          {item.title}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-5 text-center border-t border-white/10 pt-5">
                    <p className="text-gray-400 text-sm">
                      Chandra Enterprises Agro
                    </p>
                    <p className="text-green-400 font-semibold mt-1">
                      Farm Fresh • Fast Delivery
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= OUR PRODUCTS ================= */}

      <section className="py-12 bg-linear-to-b from-black to-gray-950">
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-block bg-green-500/10 text-green-400 px-4 py-2 rounded-full text-sm font-semibold border border-green-500/20">
              Our Product Categories
            </div>

            <h2 className="mt-4 text-3xl md:text-4xl font-extrabold">
              Products We Offer
            </h2>

            <p className="mt-3 text-gray-400 leading-relaxed">
              Explore our agricultural product categories and discover supply
              options for your business.
            </p>
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-8">
            {products.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.2,
                }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-linear-to-r from-green-500 to-yellow-500 opacity-0 group-hover:opacity-20 blur-2xl transition-all duration-500 rounded-3xl" />

                <div className="relative bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl hover:-translate-y-2 transition-all duration-500">
                  <div className="h-64 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>

                  <div className="p-7">
                    <span className="text-green-400 text-sm font-semibold">
                      {item.tag}
                    </span>

                    <h3 className="mt-3 text-2xl font-bold">{item.title}</h3>

                    <p className="mt-4 text-gray-400 leading-relaxed">
                      {item.description}
                    </p>

                    <button
                      onClick={() => navigate("/products")}
                      className="mt-6 inline-flex items-center gap-2 text-yellow-400 hover:text-yellow-300 font-semibold cursor-pointer"
                    >
                      Explore Products
                      <FaArrowRight />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= MISSION & VISION ================= */}

      <section className="py-8 bg-linear-to-b from-black to-gray-950">
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <div className="grid md:grid-cols-2 gap-7">
            {/* MISSION */}

            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-[40px] p-8 backdrop-blur-xl"
            >
              <div className="w-14 h-14 rounded-3xl bg-green-500 flex items-center justify-center text-2xl text-white">
                <FaUsers />
              </div>

              <h3 className="mt-6 text-3xl font-bold">Our Mission</h3>

              <p className="mt-5 text-gray-400 leading-relaxed text-lg">
                To provide quality agricultural products, professional
                packaging, dependable logistics and customer-focused wholesale
                supply services.
              </p>
            </motion.div>

            {/* VISION */}

            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-[40px] p-8 backdrop-blur-xl"
            >
              <div className="w-14 h-14 rounded-3xl bg-yellow-500 flex items-center justify-center text-2xl text-black">
                <FaAward />
              </div>

              <h3 className="mt-6 text-3xl font-bold">Our Vision</h3>

              <p className="mt-5 text-gray-400 leading-relaxed text-lg">
                To become a trusted agricultural supply and logistics brand by
                delivering quality products, building lasting customer
                relationships and improving supply chain services.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}

      <section className="py-8">
        <div className="max-w-8xl mx-auto px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-block bg-green-500/10 text-green-400 px-4 py-2 rounded-full text-sm font-semibold border border-green-500/20">
              Why Choose Us
            </div>

            <h2 className="mt-6 text-3xl md:text-4xl font-extrabold">
              Your Reliable Agricultural Supply Partner
            </h2>

            <p className="mt-4 text-gray-400 leading-relaxed">
              We focus on quality, reliable service and long-term business
              relationships.
            </p>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-linear-to-r from-green-500 to-yellow-500 opacity-0 group-hover:opacity-20 blur-2xl transition-all duration-500 rounded-3xl" />

                <div className="relative h-full bg-white/5 border border-white/10 rounded-3xl p-7 backdrop-blur-xl hover:-translate-y-3 transition-all duration-500">
                  <div className="w-14 h-14 rounded-3xl bg-linear-to-r from-green-500 to-yellow-500 flex items-center justify-center text-2xl text-white">
                    {item.icon}
                  </div>

                  <h3 className="mt-7 text-xl font-bold">{item.title}</h3>

                  <p className="mt-4 text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}

      <section className="py-12 bg-linear-to-br from-green-950 via-black to-yellow-950">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
          >
            <div className="inline-block bg-yellow-500/10 text-yellow-400 px-5 py-2 rounded-full text-sm font-semibold border border-yellow-500/20">
              Let's Work Together
            </div>

            <h2 className="mt-6 text-3xl md:text-5xl font-extrabold leading-tight">
              Looking for Quality Agricultural Products?
              <span className="block text-yellow-400 mt-3">Let's Connect</span>
            </h2>

            <p className="mt-6 text-lg text-gray-300 leading-relaxed max-w-3xl mx-auto">
              Contact Chandra Enterprises for product availability, wholesale
              pricing, packaging requirements and logistics support.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center mt-10">
              <a
                href="https://wa.me/919694578476"
                target="_blank"
                rel="noreferrer"
                className="bg-green-600 hover:bg-green-700 px-8 py-5 rounded-2xl text-lg font-semibold transition-all duration-300 hover:scale-105"
              >
                <FaWhatsapp className="inline mr-2" />
                WhatsApp Inquiry
              </a>

              <button
                onClick={() => navigate("/inquiry")}
                className="bg-yellow-400 hover:bg-yellow-500 text-black px-8 py-5 rounded-2xl text-lg font-semibold transition-all duration-300 hover:scale-105"
              >
                Request a Quote
                <FaArrowRight className="inline ml-2" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
