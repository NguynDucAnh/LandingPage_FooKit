import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Wallet, Utensils, HeartPulse, 
  Sparkles, Apple, PlayCircle, Star, 
  CheckCircle2, Clock, Leaf, ShieldCheck, 
  Play
} from 'lucide-react';

import coverImg from './assets/ảnh bìa.png';
import logoImg from './assets/logo fookit 2.jpg';
import socialGirlImg from './assets/social post opton 2.png';
import socialFoodImg from './assets/social post.png';

const COLORS = {
  primary: '#5EAA3D',
  dark: '#2F6B2A',
  accent: '#F7941D',
  bg: '#FFF9F1',
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-3 cursor-pointer">
          <img src={logoImg} alt="Fookit Logo" className="w-12 h-12 rounded-2xl object-cover border-2 shadow-sm" style={{ borderColor: COLORS.primary }} />
          <span className="text-3xl font-black tracking-tighter" style={{ color: COLORS.dark }}>
            foo<span style={{ color: COLORS.accent }}>kit</span>
          </span>
        </div>

        <div className="hidden md:flex items-center space-x-10 font-bold text-gray-600">
          <a href="#trang-chu" className="hover:text-[#5EAA3D] transition-colors">Trang chủ</a>
          <a href="#tinh-nang" className="hover:text-[#5EAA3D] transition-colors">Tính năng</a>
          <a href="#loi-ich" className="hover:text-[#5EAA3D] transition-colors">Lợi ích</a>
          <a href="#tai-ung-dung" className="hover:text-[#5EAA3D] transition-colors">Tải ứng dụng</a>
        </div>

        <div className="hidden md:block">
          <button className="text-white px-7 py-3 rounded-full font-bold transition-all hover:shadow-lg hover:-translate-y-0.5" style={{ backgroundColor: COLORS.accent }}>
            Dùng thử miễn phí
          </button>
        </div>

        <button className="md:hidden text-gray-800" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl py-6 flex flex-col items-center space-y-6 border-t"
          >
            <a href="#trang-chu" className="font-bold text-lg text-gray-700" onClick={() => setMobileMenuOpen(false)}>Trang chủ</a>
            <a href="#tinh-nang" className="font-bold text-lg text-gray-700" onClick={() => setMobileMenuOpen(false)}>Tính năng</a>
            <a href="#loi-ich" className="font-bold text-lg text-gray-700" onClick={() => setMobileMenuOpen(false)}>Lợi ích</a>
            <a href="#tai-ung-dung" className="font-bold text-lg text-gray-700" onClick={() => setMobileMenuOpen(false)}>Tải ứng dụng</a>
            <button className="text-white px-8 py-3 rounded-full font-bold w-10/12 mt-2 text-lg shadow-md" style={{ backgroundColor: COLORS.accent }}>
              Dùng thử miễn phí
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="trang-chu" className="pt-36 pb-20 overflow-hidden relative">
      <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full opacity-20 blur-3xl -z-10" style={{ backgroundColor: COLORS.primary }}></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full opacity-20 blur-3xl -z-10" style={{ backgroundColor: COLORS.accent }}></div>
      
      <div className="container mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center lg:text-left z-10"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6 font-bold text-sm shadow-sm bg-white text-gray-700 border border-gray-100">
            <Leaf size={18} style={{ color: COLORS.primary }} />
            Ăn ngon • Tiết kiệm • Sống khỏe
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black leading-[1.1] mb-6 text-gray-900 tracking-tight">
            Ăn ngon mỗi ngày <br />
            <span style={{ color: COLORS.accent }}>Không lo về giá!</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
            Fookit là trợ lý bếp thông minh giúp bạn lên thực đơn ngon – rẻ – đủ chất chỉ trong vài giây. Dành riêng cho sinh viên và người bận rộn.
          </p>
          
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-12">
            <button className="flex items-center gap-3 text-white px-7 py-3.5 rounded-2xl font-bold transition-all hover:shadow-xl hover:-translate-y-1" style={{ backgroundColor: COLORS.dark }}>
              <Apple size={28} />
              <div className="text-left">
                <div className="text-[11px] font-medium leading-tight opacity-90">Tải trên</div>
                <div className="text-lg leading-tight">App Store</div>
              </div>
            </button>
            <button className="flex items-center gap-3 text-white px-7 py-3.5 rounded-2xl font-bold transition-all hover:shadow-xl hover:-translate-y-1" style={{ backgroundColor: COLORS.primary }}>
              <PlayCircle size={28} />
              <div className="text-left">
                <div className="text-[11px] font-medium leading-tight opacity-90">Tải trên</div>
                <div className="text-lg leading-tight">Google Play</div>
              </div>
            </button>
            <button className="flex items-center gap-2 text-gray-700 px-7 py-3.5 rounded-2xl font-bold transition-all hover:bg-gray-50 border-2 border-gray-200 bg-white">
              <Play size={20} style={{ color: COLORS.accent }} className="fill-current" />
              Xem Demo
            </button>
          </div>

          <div className="flex items-center justify-center lg:justify-start gap-8 border-t border-gray-200/60 pt-8">
            <div>
              <p className="text-3xl font-black" style={{ color: COLORS.dark }}>10.000+</p>
              <p className="text-sm text-gray-500 font-bold mt-1 uppercase tracking-wider">Công thức</p>
            </div>
            <div className="w-px h-12 bg-gray-200"></div>
            <div>
              <p className="text-3xl font-black" style={{ color: COLORS.dark }}>100.000+</p>
              <p className="text-sm text-gray-500 font-bold mt-1 uppercase tracking-wider">Người dùng</p>
            </div>
            <div className="w-px h-12 bg-gray-200"></div>
            <div>
              <p className="text-3xl font-black" style={{ color: COLORS.accent }}>30%</p>
              <p className="text-sm text-gray-500 font-bold mt-1 uppercase tracking-wider">Tiết kiệm chi phí</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 relative mt-16 lg:mt-0 w-full max-w-lg lg:max-w-xl mx-auto"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] h-[100%] rounded-full opacity-10 blur-3xl -z-10" style={{ backgroundColor: COLORS.primary }}></div>
          
          <motion.div 
            animate={{ y: [-10, 10, -10] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-[6px] border-white bg-white"
          >
            <img src={socialFoodImg} alt="Fookit App Concept" className="w-full h-auto object-cover" />
          </motion.div>
          
          <motion.div 
            animate={{ y: [-5, 5, -5] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
            className="absolute -top-8 -left-8 bg-white p-3 rounded-3xl shadow-xl z-20 border-4 border-white"
          >
            <img src={logoImg} alt="Mascot" className="w-20 h-20 rounded-2xl object-cover" />
          </motion.div>
          
          <motion.div 
            animate={{ y: [5, -5, 5] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 2 }}
            className="absolute top-24 -right-10 bg-white px-5 py-3 rounded-2xl shadow-xl z-20 flex items-center gap-3 font-bold text-lg border-2 border-gray-50" style={{ color: COLORS.primary }}
          >
            <CheckCircle2 size={24} /> Đủ chất
          </motion.div>
          
          <motion.div 
             animate={{ y: [-8, 8, -8] }}
             transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut", delay: 0.5 }}
             className="absolute bottom-16 -left-12 bg-white px-6 py-4 rounded-3xl shadow-xl z-20 flex items-center gap-4 border-2 border-gray-50"
          >
             <div className="p-3 rounded-2xl" style={{ backgroundColor: COLORS.bg }}>
               <Wallet size={32} style={{ color: COLORS.accent }} />
             </div>
             <div>
               <p className="text-sm text-gray-500 font-bold mb-1">Chi phí hôm nay</p>
               <p className="font-black text-2xl" style={{ color: COLORS.dark }}>Chỉ 30K</p>
             </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const CoreValues = () => {
  const values = [
    { icon: <Wallet size={28} />, title: 'Tiết kiệm', desc: 'Tối ưu chi phí ăn uống mỗi ngày.' },
    { icon: <Utensils size={28} />, title: 'Ăn ngon', desc: 'Đề xuất món ăn đa dạng.' },
    { icon: <HeartPulse size={28} />, title: 'Sống khỏe', desc: 'Thực đơn cân bằng dinh dưỡng.' },
    { icon: <Sparkles size={28} />, title: 'Thông minh', desc: 'Gợi ý món ăn theo ngân sách.' }
  ];

  return (
    <section className="py-12 bg-white relative z-20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative lg:-top-24">
          {values.map((v, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 transition-all hover:-translate-y-2 hover:shadow-2xl group"
            >
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform" style={{ backgroundColor: '#EFFFF4', color: COLORS.primary }}>
                {v.icon}
              </div>
              <h3 className="text-2xl font-black mb-3" style={{ color: COLORS.dark }}>{v.title}</h3>
              <p className="text-gray-600 font-medium text-lg leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      title: 'Tối Ưu Chi Phí',
      desc: 'Chỉ cần nhập ngân sách mỗi ngày (Ví dụ: 30K, 50K), Fookit sẽ tự động tính toán và gợi ý cho bạn những món ăn phù hợp nhất, đảm bảo không "viêm màng túi" cuối tháng.',
      img: coverImg,
      icon: <Wallet size={24} />,
      points: ['Không lo vung tay quá trán', 'Thử thách nấu ăn với giá siêu sinh viên']
    },
    {
      title: 'Gợi Ý Nguyên Liệu',
      desc: 'Không biết mua gì? Fookit đề xuất chi tiết danh sách nguyên liệu cần thiết và gợi ý luôn chợ hoặc siêu thị gần bạn có giá tốt nhất để bạn dễ dàng chuẩn bị.',
      img: socialGirlImg,
      icon: <Sparkles size={24} />,
      points: ['Danh sách đi chợ thông minh', 'Tiết kiệm thời gian mua sắm']
    },
    {
      title: 'Cá Nhân Hóa Thông Minh',
      desc: 'Chọn chế độ ăn theo ý thích: Eat Clean, Tăng cơ, Ăn vặt. Fookit sẽ lên thực đơn phù hợp với mục tiêu sức khỏe của bạn.',
      img: socialFoodImg,
      icon: <HeartPulse size={24} />,
      points: ['Thực đơn đa dạng mỗi ngày', 'Đạt mục tiêu sức khỏe dễ dàng']
    },
    {
      title: 'Nấu Gì Từ Tủ Lạnh?',
      desc: 'Nhập những nguyên liệu bạn đang còn thừa trong tủ lạnh, Fookit sẽ "biến hóa" ra món ngon chỉ trong 3 giây! Giải pháp hoàn hảo để chống lãng phí.',
      img: coverImg, 
      icon: <Utensils size={24} />,
      points: ['Chống lãng phí thực phẩm', 'Khám phá công thức mới lạ']
    }
  ];

  return (
    <section id="tinh-nang" className="py-24" style={{ backgroundColor: COLORS.bg }}>
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-black mb-6" style={{ color: COLORS.dark }}>Trợ Lý Bếp Của Riêng Bạn</h2>
          <p className="text-xl text-gray-600 font-medium leading-relaxed">Khám phá các tính năng thông minh giúp trải nghiệm nấu ăn của bạn trở nên dễ dàng và thú vị hơn bao giờ hết.</p>
        </div>

        <div className="space-y-32">
          {features.map((feature, index) => {
            const isEven = index % 2 === 0;
            return (
              <div key={index} className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-16`}>
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className="flex-1 w-full"
                >
                  <div className="relative">
                    <div className="absolute inset-0 transform translate-x-4 translate-y-4 rounded-[2.5rem] -z-10" style={{ backgroundColor: isEven ? COLORS.primary : COLORS.accent, opacity: 0.2 }}></div>
                    <img src={feature.img} alt={feature.title} className="w-full h-[450px] object-cover object-center rounded-[2.5rem] shadow-xl border-4 border-white" />
                  </div>
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className="flex-1"
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-8 shadow-sm" style={{ backgroundColor: '#fff', color: isEven ? COLORS.primary : COLORS.accent }}>
                    {feature.icon}
                  </div>
                  <h3 className="text-3xl md:text-4xl font-black mb-6" style={{ color: COLORS.dark }}>{feature.title}</h3>
                  <p className="text-xl text-gray-600 mb-8 leading-relaxed font-medium">{feature.desc}</p>
                  <ul className="space-y-4">
                    {feature.points.map((point, i) => (
                      <li key={i} className="flex items-center gap-4 text-gray-800 font-bold text-lg">
                        <CheckCircle2 size={24} style={{ color: COLORS.primary }} className="flex-shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 text-center">
        <h2 className="text-4xl md:text-5xl font-black mb-20" style={{ color: COLORS.dark }}>3 Bước Đơn Giản Để Bắt Đầu</h2>
        
        <div className="flex flex-col md:flex-row justify-center items-start gap-12 relative max-w-5xl mx-auto">
          {/* Timeline line */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-1.5 bg-gray-100 rounded-full -z-10"></div>
          
          {[
            { num: 1, title: 'Nhập Ngân Sách', desc: 'Cho Fookit biết bạn muốn chi bao nhiêu tiền cho bữa ăn hôm nay (VD: 30K, 50K).', color: COLORS.accent },
            { num: 2, title: 'Chọn Chế Độ Ăn', desc: 'Eat clean, tăng cơ hay ăn tự do? Chọn ngay chế độ phù hợp với sở thích của bạn.', color: COLORS.primary },
            { num: 3, title: 'Nhận Thực Đơn', desc: 'Nhận ngay công thức chi tiết và danh sách đi chợ siêu tiết kiệm.', color: COLORS.dark }
          ].map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="flex-1 flex flex-col items-center w-full"
            >
              <div className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-black text-white shadow-xl mb-8 z-10 border-4 border-white" style={{ backgroundColor: step.color }}>
                {step.num}
              </div>
              <h4 className="text-2xl font-black mb-4" style={{ color: COLORS.dark }}>{step.title}</h4>
              <p className="text-lg text-gray-600 font-medium max-w-[280px]">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AppPreview = () => {
  return (
    <section className="py-24 relative overflow-hidden" style={{ backgroundColor: COLORS.dark }}>
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
      
      <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-black mb-8 text-white">Giao Diện Thân Thiện, Dễ Sử Dụng</h2>
        <p className="text-xl text-white/90 mb-16 max-w-3xl mx-auto font-medium leading-relaxed">
          Thiết kế hiện đại, thông minh giúp bạn thao tác nhanh chóng và tìm thấy cảm hứng nấu ăn mỗi ngày.
        </p>
        
        <div className="flex flex-col md:flex-row justify-center gap-8 md:gap-12 items-center">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="w-full max-w-[320px] bg-white rounded-[3rem] p-3 shadow-2xl transition-transform duration-500"
          >
             <div className="bg-gray-100 rounded-[2.5rem] overflow-hidden relative border border-gray-100">
                <img src={coverImg} alt="Banner Preview" className="w-full object-cover object-center h-[550px]" />
             </div>
          </motion.div>
          
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="w-full max-w-[360px] bg-white rounded-[3rem] p-3 shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-transform duration-500 z-10 md:-translate-y-10"
          >
             <div className="bg-gray-100 rounded-[2.5rem] overflow-hidden relative border border-gray-100">
                <img src={socialFoodImg} alt="Food Post Preview" className="w-full object-cover object-center h-[600px]" />
             </div>
          </motion.div>
          
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="w-full max-w-[320px] bg-white rounded-[3rem] p-3 shadow-2xl transition-transform duration-500"
          >
             <div className="bg-gray-100 rounded-[2.5rem] overflow-hidden relative border border-gray-100">
                <img src={socialGirlImg} alt="Girl Post Preview" className="w-full object-cover object-center h-[550px]" />
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Benefits = () => {
  return (
    <section id="loi-ich" className="py-24 bg-white relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
           <div className="inline-block font-bold px-6 py-2 rounded-full mb-6 text-sm uppercase tracking-wider" style={{ backgroundColor: '#EFFFF4', color: COLORS.dark }}>Giá trị bạn nhận được</div>
          <h2 className="text-4xl md:text-5xl font-black" style={{ color: COLORS.dark }}>Hơn Cả Một Ứng Dụng Nấu Ăn</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <motion.div 
            whileHover={{ y: -10 }}
            className="text-center p-10 rounded-[3rem] transition-all border border-gray-100 hover:shadow-2xl" 
            style={{ backgroundColor: COLORS.bg }}
          >
            <div className="w-24 h-24 mx-auto rounded-3xl flex items-center justify-center bg-white shadow-lg mb-8">
               <Wallet size={48} style={{ color: COLORS.accent }} />
            </div>
            <div className="bg-green-100 text-green-800 text-xs font-bold px-4 py-1.5 rounded-full mb-4 inline-block">Tiết kiệm đến 30% chi phí mỗi tháng</div>
            <h3 className="text-3xl font-black mb-4" style={{ color: COLORS.dark }}>Tiết kiệm tiền</h3>
            <p className="text-gray-600 text-lg font-medium leading-relaxed">Kiểm soát chi tiêu ăn uống mỗi ngày hiệu quả. Không còn cảnh mua thừa nguyên liệu rồi bỏ đi.</p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -10 }}
            className="text-center p-10 rounded-[3rem] transition-all border border-gray-100 hover:shadow-2xl mt-0 md:mt-10" 
            style={{ backgroundColor: COLORS.bg }}
          >
            <div className="w-24 h-24 mx-auto rounded-3xl flex items-center justify-center bg-white shadow-lg mb-8">
               <ShieldCheck size={48} style={{ color: COLORS.primary }} />
            </div>
            <h3 className="text-3xl font-black mb-4 mt-8" style={{ color: COLORS.dark }}>Ăn uống khoa học</h3>
            <p className="text-gray-600 text-lg font-medium leading-relaxed">Đảm bảo cơ thể luôn nạp đủ chất dinh dưỡng thông qua các thực đơn được tính toán kỹ lưỡng.</p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -10 }}
            className="text-center p-10 rounded-[3rem] transition-all border border-gray-100 hover:shadow-2xl" 
            style={{ backgroundColor: COLORS.bg }}
          >
            <div className="w-24 h-24 mx-auto rounded-3xl flex items-center justify-center bg-white shadow-lg mb-8">
               <Clock size={48} style={{ color: COLORS.accent }} />
            </div>
            <h3 className="text-3xl font-black mb-4 mt-8" style={{ color: COLORS.dark }}>Tiết kiệm thời gian</h3>
            <p className="text-gray-600 text-lg font-medium leading-relaxed">Không còn đau đầu với câu hỏi "Hôm nay ăn gì?". Mọi công thức và gợi ý đã có sẵn trong vài giây.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section id="danh-gia" className="py-24" style={{ backgroundColor: '#EFFFF4' }}>
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black mb-6" style={{ color: COLORS.dark }}>Người Dùng Yêu Thích Fookit</h2>
          <p className="text-xl text-gray-600 font-medium">Cùng xem cộng đồng nói gì về trải nghiệm ẩm thực của họ.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              text: '"Từ ngày có Fookit, mình là sinh viên tỉnh lên thành phố không còn lo chuyện ăn mì tôm cuối tháng nữa. Gợi ý menu 30K mà vẫn có thịt cá đàng hoàng!"',
              name: 'Minh Hằng',
              role: 'Sinh viên',
              img: 'https://i.pravatar.cc/150?img=32'
            },
            {
              text: '"Tính năng \'Nấu gì từ tủ lạnh\' quá đỉnh. Chỉ cần nhập vài củ cà rốt, ít thịt băm là App gợi ý ra hẳn 3 món khác nhau. Rất tiện cho dân văn phòng bận rộn như mình."',
              name: 'Hoàng Nam',
              role: 'Người đi làm',
              img: 'https://i.pravatar.cc/150?img=11'
            },
            {
              text: '"Mình đang tập Gym nên rất cần theo dõi chế độ ăn. Tính năng lọc menu Eat Clean và Tăng Cơ của Fookit giúp mình đỡ tốn bao nhiêu thời gian nghĩ món."',
              name: 'Thanh Tùng',
              role: 'Người tập Gym',
              img: 'https://i.pravatar.cc/150?img=44'
            }
          ].map((review, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className={`bg-white p-10 rounded-[3rem] shadow-xl relative ${i === 1 ? 'md:-translate-y-6' : ''}`}
            >
              <div className="flex text-yellow-400 mb-6 gap-1">
                {[1,2,3,4,5].map(star => <Star key={star} fill="currentColor" size={24} />)}
              </div>
              <p className="text-gray-700 text-lg mb-10 italic font-medium leading-relaxed">{review.text}</p>
              <div className="flex items-center gap-5 mt-auto">
                <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden border-2 border-white shadow-md">
                  <img src={review.img} alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-black text-xl" style={{ color: COLORS.dark }}>{review.name}</h4>
                  <p className="text-md text-gray-500 font-medium">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const DownloadCTA = () => {
  return (
    <section id="tai-ung-dung" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#5EAA3D] to-[#2F6B2A]"></div>
      <div className="absolute inset-0 z-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 2px, transparent 0)', backgroundSize: '40px 40px' }}></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="bg-white/10 backdrop-blur-xl rounded-[4rem] p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-16 border border-white/30 shadow-2xl">
          <div className="flex-1 text-center md:text-left text-white">
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-[1.1]">Sẵn sàng ăn ngon và <br className="hidden md:block" />tiết kiệm hơn?</h2>
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl font-medium">
              Tham gia cùng 100.000+ người dùng Fookit để biến mỗi bữa ăn thành một niềm vui nhỏ mỗi ngày. Tải app miễn phí ngay!
            </p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-5">
              <button className="flex items-center gap-3 bg-white text-gray-900 px-8 py-4 rounded-2xl font-bold transition-all hover:shadow-2xl hover:scale-105">
                <Apple size={32} />
                <div className="text-left">
                  <div className="text-xs font-bold text-gray-500 leading-tight uppercase tracking-wide">Download on the</div>
                  <div className="text-xl leading-tight font-black">App Store</div>
                </div>
              </button>
              <button className="flex items-center gap-3 bg-white text-gray-900 px-8 py-4 rounded-2xl font-bold transition-all hover:shadow-2xl hover:scale-105">
                <PlayCircle size={32} />
                <div className="text-left">
                  <div className="text-xs font-bold text-gray-500 leading-tight uppercase tracking-wide">Get it on</div>
                  <div className="text-xl leading-tight font-black">Google Play</div>
                </div>
              </button>
            </div>
          </div>
          
          <div className="hidden lg:block flex-1 relative h-[500px]">
             <img src={socialGirlImg} alt="App on phone" className="absolute -top-32 right-0 w-auto h-[750px] object-cover object-right rounded-[3rem] shadow-[0_30px_60px_rgba(0,0,0,0.4)] border-8 border-white/20" />
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="pt-24 pb-12 bg-white border-t border-gray-100">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
               <img src={logoImg} alt="Fookit Mascot" className="w-14 h-14 rounded-2xl object-cover border-2 shadow-sm" style={{ borderColor: COLORS.primary }} />
              <span className="text-4xl font-black tracking-tighter" style={{ color: COLORS.dark }}>
                foo<span style={{ color: COLORS.accent }}>kit</span>
              </span>
            </div>
            <p className="text-gray-800 text-lg font-bold mb-4">Ăn ngon • Tiết kiệm • Sống khỏe.</p>
            <p className="text-gray-500 font-medium">Trợ lý bếp thông minh dành riêng cho sinh viên và người bận rộn.</p>
          </div>
          
          <div>
            <h4 className="font-black text-xl mb-6" style={{ color: COLORS.dark }}>Sản phẩm</h4>
            <ul className="space-y-4 text-gray-600 font-medium">
              <li><a href="#" className="hover:text-[#5EAA3D] transition-colors">Tính năng nổi bật</a></li>
              <li><a href="#" className="hover:text-[#5EAA3D] transition-colors">Hướng dẫn sử dụng</a></li>
              <li><a href="#" className="hover:text-[#5EAA3D] transition-colors">Cập nhật mới</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-black text-xl mb-6" style={{ color: COLORS.dark }}>Công ty</h4>
            <ul className="space-y-4 text-gray-600 font-medium">
              <li><a href="#" className="hover:text-[#5EAA3D] transition-colors">Về chúng tôi</a></li>
              <li><a href="#" className="hover:text-[#5EAA3D] transition-colors">Tuyển dụng</a></li>
              <li><a href="#" className="hover:text-[#5EAA3D] transition-colors">Liên hệ</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-black text-xl mb-6" style={{ color: COLORS.dark }}>Hỗ trợ</h4>
            <ul className="space-y-4 text-gray-600 font-medium">
              <li><a href="#" className="hover:text-[#5EAA3D] transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-[#5EAA3D] transition-colors">Chính sách bảo mật</a></li>
              <li><a href="#" className="hover:text-[#5EAA3D] transition-colors">Điều khoản dịch vụ</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-500 font-medium">© 2026 Fookit App. All rights reserved.</p>
          <div className="flex space-x-4 mt-6 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white hover:bg-[#5EAA3D] w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center transition-all font-bold">FB</a>
            <a href="#" className="text-gray-400 hover:text-white hover:bg-[#5EAA3D] w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center transition-all font-bold">IG</a>
            <a href="#" className="text-gray-400 hover:text-white hover:bg-[#5EAA3D] w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center transition-all font-bold">TT</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen font-sans text-gray-800 selection:bg-[#5EAA3D] selection:text-white" style={{ backgroundColor: COLORS.bg }}>
      <Navbar />
      <Hero />
      <CoreValues />
      <Features />
      <HowItWorks />
      <AppPreview />
      <Benefits />
      <Testimonials />
      <DownloadCTA />
      <Footer />
    </div>
  );
}