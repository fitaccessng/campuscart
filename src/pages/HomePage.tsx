import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useNavigate } from "react-router-dom";

import { api } from "../api/client";

// ==========================================
// TYPE DEFINITIONS
// ==========================================

interface ProductCardProps {
  id: string;
  title: string;
  vendor: string;
  price: number;
  category: string;
  image: string;
}

interface CounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
}

// ==========================================
// REUSABLE COMPONENTS
// ==========================================

type MagneticButtonProps = {
  children: React.ReactNode;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
};

function MagneticButton({ children, className, onClick, type = "button" }: MagneticButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    x.set(mouseX * 0.3);
    y.set(mouseY * 0.3);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={className}
      onClick={onClick}
      type={type}
    >
      {children}
    </motion.button>
  );
}

function AnimatedCounter({ value, suffix = "", prefix = "" }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView && ref.current) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = progress * (2 - progress);
        const currentCount = Math.floor(easeProgress * (end - start) + start);
        
        if (ref.current) {
          ref.current.textContent = prefix + currentCount.toLocaleString() + suffix;
        }

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [isInView, value, suffix, prefix]);

  return <span ref={ref} className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{prefix}0{suffix}</span>;
}

function FloatingElement({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export function HomePage() {
  const navigate = useNavigate();
  const [whatsappInput, setWhatsappInput] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVendorModalOpen, setIsVendorModalOpen] = useState(false);
  const [isVerifyingNumber, setIsVerifyingNumber] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isVendorModalOpen && !isErrorModalOpen) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsVendorModalOpen(false);
        setIsErrorModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isVendorModalOpen, isErrorModalOpen]);

  const showError = (message: string) => {
    setErrorMessage(message);
    setIsErrorModalOpen(true);
  };

  const verifyAndRouteVendor = async (value: string) => {
    const normalizedPhone = value.replace(/\D/g, "");
    if (!normalizedPhone) {
      showError("Please enter your WhatsApp number.");
      return;
    }

    if (normalizedPhone.length < 10 || normalizedPhone.length > 15) {
      showError("Please enter a valid WhatsApp number.");
      return;
    }

    try {
      setIsVerifyingNumber(true);
      localStorage.setItem("campuscart_entry_phone", normalizedPhone);
      localStorage.setItem("campuscart_last_whatsapp_number", normalizedPhone);
      const response = await api.get<{ exists: boolean }>("/auth/account-status", {
        params: { phone: normalizedPhone },
      });

      if (response.data.exists) {
        setIsVendorModalOpen(false);
        navigate(`/login?phone=${encodeURIComponent(normalizedPhone)}`);
        return;
      }

      setIsVendorModalOpen(false);
      navigate(`/signup?phone=${encodeURIComponent(normalizedPhone)}`);
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? String(error.response?.data?.detail ?? error.message ?? "")
        : error instanceof Error
          ? error.message
          : "";

      if (message.includes("Network Error")) {
        showError("The backend could not be reached. Make sure the API is running.");
      } else if (message) {
        showError(message);
      } else {
        showError("We couldn't verify that number right now. Please try again.");
      }
    } finally {
      setIsVerifyingNumber(false);
    }
  };

  const liveCatalog: ProductCardProps[] = [
    { id: "1", title: "Minimalist Leather Tote", vendor: "Ahia Studio", price: 18500, category: "Fashion", image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600" },
    { id: "2", title: "Wireless ANC Headphones", vendor: "Gadget Plug", price: 32000, category: "Electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600" },
    { id: "3", title: "Handcrafted Ceramic Mug", vendor: "Artisan Hub", price: 3200, category: "Home", image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&q=80&w=600" },
    { id: "4", title: "Organic Cotton Hoodie", vendor: "Campus Wear", price: 12500, category: "Fashion", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=600" },
    { id: "5", title: "Smart Fitness Watch", vendor: "Tech Campus", price: 45000, category: "Electronics", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600" },
    { id: "6", title: "Sourdough Bread Box", vendor: "Indiana Baker", price: 4500, category: "Food", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600" },
  ];

  const features = [
    { icon: "⚡", title: "30-Second Setup", description: "Create your store in under a minute. No coding, no technical skills required.", color: "from-blue-500 to-blue-600" },
    { icon: "💬", title: "WhatsApp Integration", description: "Orders and customer messages come directly to your WhatsApp inbox.", color: "from-green-500 to-green-600" },
    { icon: "📊", title: "Real-time Analytics", description: "Track sales, visitors, and revenue with beautiful dashboards.", color: "from-purple-500 to-purple-600" },
    { icon: "📦", title: "Smart Inventory", description: "Never oversell with real-time stock tracking across variants.", color: "from-orange-500 to-red-500" },
    { icon: "💳", title: "Multiple Payments", description: "Accept card, transfer, and USSD payments from your customers.", color: "from-pink-500 to-rose-500" },
    { icon: "📱", title: "Mobile-First", description: "Manage your entire store from your phone, anywhere, anytime.", color: "from-teal-500 to-cyan-500" },
  ];

  const steps = [
    { number: "1", title: "Sign Up Free", description: "Create your account with your phone number", color: "from-blue-500 to-blue-600" },
    { number: "2", title: "Add Products", description: "Upload photos and set your prices", color: "from-purple-500 to-purple-600" },
    { number: "3", title: "Share Link", description: "Post your store link on WhatsApp", color: "from-green-500 to-green-600" },
    { number: "4", title: "Start Selling", description: "Get orders directly on WhatsApp", color: "from-orange-500 to-red-500" },
  ];

  const testimonials = [
    { name: "Amara Okafor", role: "Fashion Designer", school: "UNN", quote: "CampusCart helped me scale from 10 to 500+ customers in 3 months. The WhatsApp integration is a game-changer!", avatar: "https://randomuser.me/api/portraits/women/1.jpg" },
    { name: "Tunde Bakare", role: "Tech Accessories", school: "UI", quote: "The inventory system is incredibly intuitive. I never oversell anymore and my customers love the seamless checkout.", avatar: "https://randomuser.me/api/portraits/men/2.jpg" },
    { name: "Chidinma Eze", role: "Food Vendor", school: "UNILAG", quote: "Best decision I made for my business. The platform handles everything from orders to payments automatically.", avatar: "https://randomuser.me/api/portraits/women/3.jpg" },
  ];

  return (
    <div className="bg-gradient-to-br from-gray-50 via-white to-gray-50 min-h-screen">
      
      {/* Navigation */}
    

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-20" />
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-full px-4 py-2 mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
                </span>
                <span className="text-sm font-medium text-blue-700">#1 for Student Entrepreneurs</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Turn Your{" "}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  WhatsApp
                </span>{" "}
                Into a Revenue Engine
              </h1>
              
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                The all-in-one commerce platform built for students. Launch your store, manage inventory, and process payments — all from your phone.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <MagneticButton
                  onClick={() => {
                    setWhatsappInput(localStorage.getItem("campuscart_entry_phone") ?? "");
                    setIsVendorModalOpen(true);
                  }}
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all text-lg"
                >
                  Get Started Free →
                </MagneticButton>
                <button className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-blue-600 hover:text-blue-600 transition-all text-lg">
                  Watch Demo ▶
                </button>
              </div>
              
              <div className="flex items-center gap-6 pt-4 border-t border-gray-200">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <img
                      key={i}
                      className="w-10 h-10 rounded-full border-2 border-white"
                      src={`https://randomuser.me/api/portraits/${i % 2 === 0 ? "women" : "men"}/${i}.jpg`}
                      alt=""
                    />
                  ))}
                  <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-bold text-gray-600">
                    +2k
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Join 2,000+ Student Vendors</p>
                  <p className="text-sm text-gray-500">Trusted by universities nationwide</p>
                </div>
              </div>
            </motion.div>
            
            {/* Right - Dashboard Preview */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl blur-2xl opacity-20" />
              
              <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                {/* Mock Browser Bar */}
                <div className="bg-gray-100 px-4 py-3 flex items-center gap-2 border-b border-gray-200">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <div className="flex-1 text-center">
                    <div className="bg-white rounded-lg px-4 py-1 text-xs text-gray-500 inline-block">
                      dashboard.campus.store
                    </div>
                  </div>
                </div>
                
                {/* Dashboard Content */}
                <div className="p-6">
                  {/* Stats Grid */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {[
                      { icon: "📈", label: "Total Revenue", value: "₦1.2M", color: "from-blue-50 to-indigo-50", iconColor: "text-blue-600" },
                      { icon: "🛒", label: "Orders", value: "847", color: "from-purple-50 to-pink-50", iconColor: "text-purple-600" },
                      { icon: "👥", label: "Customers", value: "2.4K", color: "from-green-50 to-emerald-50", iconColor: "text-green-600" },
                    ].map((stat, i) => (
                      <div key={i} className={`bg-gradient-to-br ${stat.color} rounded-xl p-4`}>
                        <div className={`${stat.iconColor} text-xl mb-2`}>{stat.icon}</div>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-gray-500">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                  
                  {/* Recent Activity */}
                  <div className="border-t border-gray-100 pt-4">
                    <div className="flex justify-between items-center mb-3">
                      <p className="font-semibold text-gray-900">Recent Orders</p>
                      <a href="#" className="text-xs text-blue-600">View all →</a>
                    </div>
                    <div className="space-y-3">
                      {[
                        { id: "#4821", name: "Amara O.", amount: "₦18,500", time: "2 min ago" },
                        { id: "#4820", name: "Tunde B.", amount: "₦32,000", time: "15 min ago" },
                      ].map((order) => (
                        <div key={order.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium text-sm text-gray-900">{order.id} - {order.name}</p>
                            <p className="text-xs text-gray-500">{order.time}</p>
                          </div>
                          <span className="text-sm font-semibold text-green-600">{order.amount}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <FloatingElement className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-3">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-xl">💬</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">WhatsApp Connected</p>
                    <p className="text-xs text-green-600">✓ Active</p>
                  </div>
                </div>
              </FloatingElement>
              
              <FloatingElement delay={1} className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-3">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-600 text-xl">⚡</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">+24% Growth</p>
                    <p className="text-xs text-gray-500">This week</p>
                  </div>
                </div>
              </FloatingElement>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: 2000, suffix: "+", label: "Active Stores", color: "text-blue-600" },
              { value: 120, prefix: "₦", suffix: "M+", label: "Transaction Volume", color: "text-purple-600" },
              { value: 50000, suffix: "+", label: "Orders Processed", color: "text-green-600" },
              { value: 98, suffix: "%", label: "Satisfaction Rate", color: "text-orange-600" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <AnimatedCounter value={stat.value} suffix={stat.suffix || ""} prefix={stat.prefix || ""} />
                <p className="text-gray-500 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-blue-50 rounded-full px-4 py-2 mb-4">
              <span className="text-blue-600 text-sm">👑</span>
              <span className="text-sm font-medium text-blue-700">Why Choose CampusCart</span>
            </div>
            <h2 className="text-4xl font-bold mb-4">Everything You Need to Succeed</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Powerful tools designed specifically for student entrepreneurs</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all border border-gray-100"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform text-2xl`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-50 rounded-full px-4 py-2 mb-4">
              <span className="text-purple-600 text-sm">🚀</span>
              <span className="text-sm font-medium text-purple-700">Simple Process</span>
            </div>
            <h2 className="text-4xl font-bold mb-4">Launch in 4 Simple Steps</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">From signup to first sale in minutes</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg text-3xl font-bold text-white`}>
                  {step.number}
                </div>
                <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center mb-12 flex-wrap gap-4">
            <div>
              <div className="inline-flex items-center gap-2 bg-green-50 rounded-full px-4 py-2 mb-4">
                <span className="text-green-600 text-sm">🔥</span>
                <span className="text-sm font-medium text-green-700">Trending Now</span>
              </div>
              <h2 className="text-4xl font-bold">Popular on Campus</h2>
            </div>
            <button className="text-blue-600 font-semibold hover:underline">
              View All →
            </button>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {liveCatalog.slice(0, 4).map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all"
              >
                <div className="relative h-64 overflow-hidden bg-gray-100">
                  <img
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    src={product.image}
                    alt={product.title}
                  />
                  <div className="absolute top-3 right-3 bg-white rounded-full px-2 py-1 text-xs font-semibold text-gray-700">
                    {idx === 0 ? "Hot 🔥" : "New"}
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-xs text-gray-500 mb-1">{product.vendor}</p>
                  <h3 className="font-bold mb-2">{product.title}</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      ₦{product.price.toLocaleString()}
                    </span>
                    <button className="w-10 h-10 rounded-full bg-gray-100 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-all">
                      +
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 mb-4 shadow-sm">
              <span className="text-yellow-500">⭐</span>
              <span className="text-sm font-medium text-gray-700">Trusted by Students</span>
            </div>
            <h2 className="text-4xl font-bold mb-4">What Students Are Saying</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <img className="w-12 h-12 rounded-full object-cover" src={testimonial.avatar} alt="" />
                  <div>
                    <h4 className="font-bold">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role} • {testimonial.school}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-sm">★</span>
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed">"{testimonial.quote}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-orange-50 rounded-full px-4 py-2 mb-4">
              <span className="text-orange-600 text-sm">🏷️</span>
              <span className="text-sm font-medium text-orange-700">Simple Pricing</span>
            </div>
            <h2 className="text-4xl font-bold mb-4">Start Free. Scale as You Grow.</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">No hidden fees. Cancel anytime.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all"
            >
              <h3 className="text-2xl font-bold mb-2">Free</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold">₦0</span>
                <span className="text-gray-500">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                {["Up to 5 Products", "Basic Analytics", "WhatsApp Orders"].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-600">
                    <span className="text-green-500">✓</span> {item}
                  </li>
                ))}
                <li className="flex items-center gap-2 text-gray-400">
                  <span>✗</span> Custom Domain
                </li>
              </ul>
              <button className="w-full py-3 border-2 border-gray-200 rounded-xl font-semibold hover:border-blue-600 hover:text-blue-600 transition-all">
                Get Started
              </button>
            </motion.div>
            
            {/* Pro Plan - Highlighted */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-white shadow-xl relative transform scale-105"
            >
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-gray-900 px-4 py-1 rounded-full text-sm font-bold">
                Most Popular
              </div>
              <h3 className="text-2xl font-bold mb-2">Starter</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold">₦9</span>
                <span className="opacity-80">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                {["Unlimited Products", "Advanced Analytics", "Priority Support", "Stock Notifications"].map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span>✓</span> {item}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 bg-white text-blue-600 rounded-xl font-semibold hover:shadow-lg transition-all">
                Start Free Trial
              </button>
            </motion.div>
            
            {/* Business Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all"
            >
              <h3 className="text-2xl font-bold mb-2">Business</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold">₦29</span>
                <span className="text-gray-500">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                {["Custom Domain", "API Access", "0% Transaction Fees", "Dedicated Support"].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-600">
                    <span className="text-green-500">✓</span> {item}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 border-2 border-gray-200 rounded-xl font-semibold hover:border-blue-600 hover:text-blue-600 transition-all">
                Contact Sales
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center text-white"
          >
            <h2 className="text-4xl font-bold mb-4">Ready to Start Selling?</h2>
            <p className="text-lg opacity-90 mb-8">
              Join thousands of student entrepreneurs already growing with CampusCart
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                type="button"
                onClick={() => {
                  setWhatsappInput(localStorage.getItem("campuscart_entry_phone") ?? "");
                  setIsVendorModalOpen(true);
                }}
                className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:shadow-xl transition-all text-lg"
              >
                Start Your Free Store →
              </button>
              <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white/10 transition-all text-lg">
                Schedule Demo
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {isVendorModalOpen ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 px-4 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setIsVendorModalOpen(false);
            }
          }}
        >
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gray-500">Vendor signup</p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">Enter your WhatsApp number</h2>
                <p className="mt-2 text-sm text-gray-600">
                  We’ll check whether you already have an account, then take you to login or registration.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsVendorModalOpen(false)}
                className="rounded-full bg-gray-100 px-3 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-200"
              >
                Close
              </button>
            </div>

            <div className="mt-6">
              <label className="mb-2 block text-sm font-semibold text-gray-700">WhatsApp number</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-500 font-medium">
                  +234
                </div>
                <input
                  type="tel"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={whatsappInput}
                  onChange={(e) => setWhatsappInput(e.target.value.replace(/\D/g, ""))}
                  placeholder="Enter your WhatsApp number"
                  className="w-full rounded-2xl border border-gray-300 bg-white py-4 pl-16 pr-36 text-base text-gray-900 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
                <button
                  type="button"
                  onClick={() => verifyAndRouteVendor(whatsappInput)}
                  disabled={isVerifyingNumber}
                  className="absolute inset-y-2 right-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isVerifyingNumber ? "Checking..." : "Continue"}
                </button>
              </div>
              <p className="mt-2 text-xs text-gray-500">We'll never share your number. Only used for store setup.</p>
            </div>
          </div>
        </div>
      ) : null}

      {isErrorModalOpen ? (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/45 px-4 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setIsErrorModalOpen(false);
            }
          }}
        >
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-red-500">Error</p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900">Something needs attention</h2>
            <p className="mt-3 text-sm leading-6 text-gray-600">{errorMessage}</p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setIsErrorModalOpen(false)}
                className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-sm font-semibold text-white"
              >
                Okay
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
