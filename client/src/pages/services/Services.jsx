import { motion } from "framer-motion";
import {
  FaTruck,
  FaWarehouse,
  FaBoxes,
  FaShippingFast,
  FaLeaf,
  FaIndustry,
  FaWhatsapp,
  FaArrowRight,
  FaSeedling,
  FaUtensils,
  FaTemperatureLow,
} from "react-icons/fa";

// Banana service images
import service1 from "../../assets/images/service1.webp";
import service2 from "../../assets/images/service2.jpg";
import service3 from "../../assets/images/service3.jpg";
import service4 from "../../assets/images/service4.png";
import service5 from "../../assets/images/service5.jpeg";
import service6 from "../../assets/images/service6.jpg";

// Mushroom service images
import service7 from "../../assets/mushroom/Mushroom1.avif";
import service8 from "../../assets/mushroom/Mushroom2.webp";
import service9 from "../../assets/mushroom/Mushroom3.jpeg";
import service10 from "../../assets/mushroom/Mushroom4.webp";

const services = [
  // BANANA SERVICES
  {
    id: 1,
    image: service1,
    icon: <FaLeaf />,
    category: "Banana Services",
    title: "Banana Wholesale Supply",
    description:
      "Premium quality banana supply for wholesalers, distributors, retailers, and bulk buyers across India.",
    number: "01",
  },
  {
    id: 2,
    image: service2,
    icon: <FaWarehouse />,
    category: "Banana Services",
    title: "Cold Storage Facilities",
    description:
      "Storage facilities designed to support banana freshness, inventory handling, and product quality preservation.",
    number: "02",
  },
  {
    id: 3,
    image: service3,
    icon: <FaTruck />,
    category: "Banana Services",
    title: "Pan India Logistics",
    description:
      "Transportation coordination for smooth and secure movement of bananas and agricultural products.",
    number: "03",
  },
  {
    id: 4,
    image: service4,
    icon: <FaBoxes />,
    category: "Banana Services",
    title: "Packaging & Loading",
    description:
      "Organized packaging and careful loading services for wholesale distribution and supply operations.",
    number: "04",
  },
  {
    id: 5,
    image: service5,
    icon: <FaShippingFast />,
    category: "Banana Services",
    title: "Reefer Truck Delivery",
    description:
      "Temperature-controlled transportation support to help maintain product quality during transit.",
    number: "05",
  },
  {
    id: 6,
    image: service6,
    icon: <FaIndustry />,
    category: "Banana Services",
    title: "Warehouse Management",
    description:
      "Warehouse handling and distribution support for efficient agricultural supply chain operations.",
    number: "06",
  },

  // MUSHROOM SERVICES
  {
    id: 7,
    image: service7,
    icon: <FaSeedling />,
    category: "Mushroom Services",
    title: "Fresh Mushroom Supply",
    description:
      "Fresh mushroom product supply for retailers, restaurants, hotels, distributors, and bulk buyers.",
    number: "07",
  },
  {
    id: 8,
    image: service8,
    icon: <FaLeaf />,
    category: "Mushroom Services",
    title: "Mushroom Products & Varieties",
    description:
      "Explore mushroom varieties such as Button, Oyster, Milky, and Shiitake, subject to product availability.",
    number: "08",
  },
  {
    id: 9,
    image: service9,
    icon: <FaBoxes />,
    category: "Mushroom Services",
    title: "Mushroom Packaging",
    description:
      "Packaging solutions for mushroom products designed to support careful handling, product presentation, and distribution.",
    number: "09",
  },
  {
    id: 10,
    image: service10,
    icon: <FaTemperatureLow />,
    category: "Mushroom Services",
    title: "Mushroom Storage & Distribution",
    description:
      "Storage and distribution support for mushroom products, with handling requirements based on product type.",
    number: "10",
  },
];

const bananaProcess = [
  "Farm Collection",
  "Quality Inspection",
  "Cold Storage",
  "Packaging & Loading",
  "Transportation",
  "Delivery",
];

const mushroomProcess = [
  "Product Sourcing",
  "Quality Checking",
  "Sorting & Grading",
  "Packaging",
  "Storage",
  "Distribution",
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

const ServiceCard = ({ service, index }) => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
    viewport={{ once: true, amount: 0.15 }}
    className="group relative rounded-2xl overflow-hidden border border-white/10 bg-white/4 hover:border-green-500/50 hover:-translate-y-1 transition-all duration-300"
  >
    <div className="relative h-48 md:h-52 overflow-hidden">
      <img
        src={service.image}
        alt={service.title}
        loading="lazy"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />

      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent" />

      <span className="absolute top-3 right-3 text-xs font-bold text-white bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full">
        {service.number}
      </span>

      <div className="absolute bottom-3 left-4 w-11 h-11 rounded-xl bg-linear-to-br from-green-500 to-yellow-500 flex items-center justify-center text-white text-xl shadow-lg">
        {service.icon}
      </div>
    </div>

    <div className="p-5">
      <span className="text-[10px] font-bold uppercase tracking-wider text-green-400">
        {service.category}
      </span>

      <h3 className="mt-1 text-lg md:text-xl font-bold group-hover:text-yellow-400 transition-colors">
        {service.title}
      </h3>

      <p className="mt-2 text-sm text-gray-400 leading-relaxed min-h-15">
        {service.description}
      </p>

      <a
        href={`https://wa.me/919694578476?text=${encodeURIComponent(
          `Hello Chandra Enterprises, I am interested in ${service.title}. Please share more details.`,
        )}`}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-green-400 hover:text-yellow-400 transition-colors"
      >
        Enquire Now
        <FaArrowRight className="text-xs" />
      </a>
    </div>
  </motion.div>
);

const ProcessSection = ({ title, subtitle, steps }) => (
  <div className="mt-10">
    <div className="text-center">
      <h3 className="text-xl md:text-2xl font-bold">{title}</h3>
      <p className="mt-2 text-sm text-gray-400">{subtitle}</p>
    </div>

    <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
      {steps.map((step, index) => (
        <motion.div
          key={step}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.5, delay: index * 0.07 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="w-14 h-14 md:w-16 md:h-16 mx-auto rounded-full bg-linear-to-br from-green-500 to-yellow-500 flex items-center justify-center text-xl md:text-2xl font-extrabold text-black shadow-lg">
            {index + 1}
          </div>

          <h4 className="mt-3 text-sm md:text-base font-semibold text-gray-200">
            {step}
          </h4>
        </motion.div>
      ))}
    </div>
  </div>
);

const Services = () => {
  const bananaServices = services.filter(
    (service) => service.category === "Banana Services",
  );

  const mushroomServices = services.filter(
    (service) => service.category === "Mushroom Services",
  );

  return (
    <div className="bg-black text-white overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative py-10 md:py-14">
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full pointer-events-none" />

        <div className="relative max-w-8xl mx-auto px-5 md:px-8 text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.7 }}
          >
            <h1 className="mt-4 text-2xl md:text-4xl font-extrabold leading-tight">
              Our <span className="text-yellow-400">Services</span>
            </h1>

            <p className="mt-2 max-w-2xl mx-auto text-sm md:text-base text-gray-300 leading-relaxed">
              Complete agricultural product solutions from banana wholesale
              supply and logistics to fresh mushroom products, packaging,
              storage, and distribution.
            </p>
          </motion.div>
        </div>
      </section>

      {/* BANANA SERVICES */}
      <section className="py-2 md:py-4">
        <div className="max-w-8xl mx-auto px-5 md:px-8">
          <div className="text-center mb-7">
            <span className="text-green-400 text-sm font-bold uppercase tracking-[3px]">
              Banana Division
            </span>

            <h2 className="mt-2 text-2xl md:text-3xl font-bold">
              Banana Supply & Logistics
            </h2>

            <p className="mt-2 text-sm text-gray-400 max-w-xl mx-auto">
              Wholesale supply, storage, packaging, and transportation solutions
              for banana distribution.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {bananaServices.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* MUSHROOM SERVICES */}
      <section className="py-8 md:py-10 bg-linear-to-b from-green-950/20 via-black to-black">
        <div className="max-w-8xl mx-auto px-5 md:px-8">
          <div className="text-center mb-7">
            <span className="text-yellow-400 text-sm font-bold uppercase tracking-[3px]">
              Mushroom Division
            </span>

            <h2 className="mt-2 text-2xl md:text-3xl font-bold">
              Mushroom{" "}
              <span className="text-green-400">Products & Services</span>
            </h2>

            <p className="mt-2 text-sm text-gray-400 max-w-2xl mx-auto">
              Mushroom product sourcing, varieties, packaging, storage, and
              distribution solutions for businesses and bulk buyers.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {mushroomServices.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="py-6 md:py-8">
        <div className="max-w-8xl mx-auto px-5 md:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block px-4 py-2 rounded-full text-yellow-400 text-sm font-semibold bg-yellow-500/10 border border-yellow-500/20">
              Our Workflow
            </span>

            <h2 className="mt-3 text-2xl md:text-3xl font-extrabold">
              How We <span className="text-green-400">Work</span>
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Organized handling and distribution processes for our agricultural
              product divisions.
            </p>
          </div>

          <ProcessSection
            title="Banana Supply Process"
            subtitle="From farm collection to customer delivery."
            steps={bananaProcess}
          />

          <div className="mt-12 border-t border-white/10 pt-10">
            <ProcessSection
              title="Mushroom Product Process"
              subtitle="From product sourcing to final distribution."
              steps={mushroomProcess}
            />
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="px-5 py-6 md:py-8">
        <div className="relative max-w-6xl mx-auto overflow-hidden rounded-3xl border border-green-500/20 bg-linear-to-br from-green-950 via-gray-950 to-yellow-950/50 px-6 py-9 md:px-12 md:py-12 text-center">
          <div className="absolute -top-20 -right-10 w-64 h-64 bg-yellow-500/10 blur-3xl rounded-full pointer-events-none" />
          <div className="absolute -bottom-20 -left-10 w-64 h-64 bg-green-500/10 blur-3xl rounded-full pointer-events-none" />

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <span className="inline-block text-yellow-400 text-sm font-bold uppercase tracking-[3px]">
              Let's Work Together
            </span>

            <h2 className="mt-3 text-2xl md:text-4xl font-extrabold leading-tight">
              Looking for Quality Agricultural Products?
            </h2>

            <p className="mt-3 max-w-2xl mx-auto text-sm md:text-base text-gray-300 leading-relaxed">
              Contact Chandra Enterprises for banana wholesale supply, mushroom
              products, storage, packaging, and distribution enquiries.
            </p>

            <a
              href={`https://wa.me/919694578476?text=${encodeURIComponent(
                "Hello Chandra Enterprises, I would like to enquire about your Banana and Mushroom products and services.",
              )}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-3 mt-6 px-7 py-3.5 rounded-xl bg-green-600 hover:bg-green-500 text-white font-bold text-sm md:text-base shadow-lg shadow-green-900/30 hover:scale-105 transition-all duration-300"
            >
              <FaWhatsapp className="text-xl" />
              WhatsApp Inquiry
              <FaArrowRight className="text-sm" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
