
"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Swal from "sweetalert2";

export default function Contact() {

  const handleSubmit = async (e) => {
    e.preventDefault();

    await Swal.fire({
      icon: "success",
      title: "ส่งข้อความสำเร็จ",
      text: "ขอบคุณที่ติดต่อ LUNAR เราจะติดต่อกลับโดยเร็วที่สุด",
      confirmButtonColor: "#111111",
    });

    e.target.reset();
  };

  return (
    <main className="min-h-screen bg-[#080808] text-white">

      <Navbar />

      {/* ================= HERO ================= */}

      <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=2000&q=90"
          alt="LUNAR Watch"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/65" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-black/20" />

        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">

          <div className="max-w-3xl">

            <p className="text-xs md:text-sm tracking-[0.5em] uppercase text-gray-300 mb-7">
              LUNAR WATCH COLLECTION
            </p>

            <h1 className="text-5xl md:text-8xl font-serif font-light tracking-wide">
              Contact Us
            </h1>

            <div className="w-16 h-px bg-white/60 mx-auto my-8" />

            <p className="text-gray-300 text-sm md:text-lg leading-relaxed max-w-xl mx-auto">
              Every moment deserves attention.
              <br />
              เราพร้อมดูแลทุกช่วงเวลาของคุณ
            </p>

          </div>

        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400 text-[10px] tracking-[0.4em]">
          SCROLL TO EXPLORE
        </div>

      </section>


      {/* ================= CONTACT SECTION ================= */}

      <section className="py-20 md:py-32 px-5 md:px-10">

        <div className="max-w-7xl mx-auto">

          {/* HEADING */}

          <div className="text-center mb-20">

            <p className="text-xs tracking-[0.5em] uppercase text-gray-500 mb-5">
              GET IN TOUCH
            </p>

            <h2 className="text-4xl md:text-6xl font-serif font-light">
              We'd Love To Hear From You
            </h2>

            <p className="text-gray-500 mt-6 max-w-xl mx-auto leading-relaxed">
              หากคุณมีข้อสงสัยเกี่ยวกับสินค้า การสั่งซื้อ
              หรือบริการหลังการขาย ทีมงาน LUNAR
              พร้อมให้คำแนะนำและดูแลคุณ
            </p>

          </div>


          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">

            {/* ================= FORM ================= */}

            <div className="bg-[#111111] border border-white/10 rounded-2xl p-6 md:p-10">

              <div className="mb-10">

                <p className="text-xs tracking-[0.4em] uppercase text-gray-500 mb-4">
                  SEND A MESSAGE
                </p>

                <h3 className="text-3xl md:text-4xl font-serif font-light">
                  Let's Talk
                </h3>

                <p className="text-gray-500 text-sm mt-4">
                  กรุณากรอกข้อมูลเพื่อให้เราติดต่อกลับ
                </p>

              </div>


              <form onSubmit={handleSubmit} className="space-y-6">

                {/* NAME */}

                <div>

                  <label className="block text-xs tracking-widest text-gray-400 mb-3">
                    ชื่อ
                  </label>

                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="กรอกชื่อของคุณ"
                    className="w-full bg-[#080808] border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-600 outline-none focus:border-white/50 transition duration-300"
                  />

                </div>


                {/* EMAIL */}

                <div>

                  <label className="block text-xs tracking-widest text-gray-400 mb-3">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="your@email.com"
                    className="w-full bg-[#080808] border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-600 outline-none focus:border-white/50 transition duration-300"
                  />

                </div>


                {/* PHONE */}

                <div>

                  <label className="block text-xs tracking-widest text-gray-400 mb-3">
                    เบอร์โทรศัพท์
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="08x-xxx-xxxx"
                    className="w-full bg-[#080808] border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-600 outline-none focus:border-white/50 transition duration-300"
                  />

                </div>


                {/* SUBJECT */}

                <div>

                  <label className="block text-xs tracking-widest text-gray-400 mb-3">
                    หัวข้อ
                  </label>

                  <select
                    name="subject"
                    className="w-full bg-[#080808] border border-white/10 rounded-xl px-5 py-4 text-gray-300 outline-none focus:border-white/50 transition duration-300"
                  >

                    <option value="product">สอบถามสินค้า</option>
                    <option value="order">สอบถามคำสั่งซื้อ</option>
                    <option value="shipping">สอบถามการจัดส่ง</option>
                    <option value="warranty">สอบถามการรับประกัน</option>
                    <option value="other">อื่น ๆ</option>

                  </select>

                </div>


                {/* MESSAGE */}

                <div>

                  <label className="block text-xs tracking-widest text-gray-400 mb-3">
                    ข้อความ
                  </label>

                  <textarea
                    name="message"
                    rows={5}
                    required
                    placeholder="พิมพ์ข้อความของคุณ..."
                    className="w-full bg-[#080808] border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-600 outline-none focus:border-white/50 transition duration-300 resize-none"
                  />

                </div>


                {/* BUTTON */}

                <button
                  type="submit"
                  className="w-full py-4 bg-white text-black rounded-xl font-semibold tracking-widest text-sm hover:bg-gray-300 hover:-translate-y-1 transition duration-300"
                >
                  SEND MESSAGE →
                </button>

                <p className="text-center text-gray-600 text-xs">
                  Thank you for choosing LUNAR WATCH.
                </p>

              </form>

            </div>


            {/* ================= INFORMATION ================= */}

            <div className="flex flex-col justify-center">

              <p className="text-xs tracking-[0.5em] uppercase text-gray-500 mb-5">
                LUNAR WATCH STORE
              </p>

              <h3 className="text-4xl md:text-6xl font-serif font-light leading-tight mb-8">
                We're Here
                <br />
                <span className="text-gray-500">
                  For You.
                </span>
              </h3>

              <p className="text-gray-400 leading-relaxed mb-12 max-w-md">
                เราเชื่อว่านาฬิกาไม่ใช่เพียงเครื่องบอกเวลา
                แต่เป็นส่วนหนึ่งของตัวตนและความทรงจำ
                LUNAR พร้อมมอบประสบการณ์ที่ดีที่สุดให้กับคุณ
              </p>


              <div className="space-y-8">


                {/* STORE */}

                <div className="flex gap-5 border-b border-white/10 pb-8">

                  <div className="w-12 h-12 shrink-0 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">

                    <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M5 10V20H19V10M3 10L5 4H19L21 10M9 20V14H15V20" />
                    </svg>

                  </div>

                  <div>

                    <p className="text-xs tracking-widest uppercase text-gray-500 mb-3">
                      Our Store
                    </p>

                    <h4 className="text-lg mb-2">
                      LUNAR Watch Store
                    </h4>

                    <p className="text-gray-500 text-sm leading-relaxed">
                      123 ถนนนิมมานเหมินท์
                      <br />
                      ตำบลสุเทพ อำเภอเมือง
                      <br />
                      เชียงใหม่ 50200
                    </p>

                  </div>

                </div>


                {/* EMAIL */}

                <div className="flex gap-5 border-b border-white/10 pb-8">

                  <div className="w-12 h-12 shrink-0 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">

                    <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M3 6L12 13L21 6M5 19H19A2 2 0 0021 17V7A2 2 0 0019 5H5A2 2 0 003 7V17A2 2 0 005 19Z" />
                    </svg>

                  </div>

                  <div>

                    <p className="text-xs tracking-widest uppercase text-gray-500 mb-3">
                      Email Address
                    </p>

                    <a
                      href="mailto:contact@lunarwatch.com"
                      className="text-lg hover:text-gray-400 transition"
                    >
                      contact@lunarwatch.com
                    </a>

                    <p className="text-sm text-gray-600 mt-2">
                      เราจะตอบกลับภายใน 24 ชั่วโมง
                    </p>

                  </div>

                </div>


                {/* PHONE */}

                <div className="flex gap-5 border-b border-white/10 pb-8">

                  <div className="w-12 h-12 shrink-0 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">

                    <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M3 5A2 2 0 015 3H8L10 8L7.5 9.5C8.5 12 10.5 14 13 15L14.5 12.5L19.5 14.5V17A2 2 0 0117.5 19C9 19 3 13 3 5Z" />
                    </svg>

                  </div>

                  <div>

                    <p className="text-xs tracking-widest uppercase text-gray-500 mb-3">
                      Phone Number
                    </p>

                    <a
                      href="tel:0801234567"
                      className="text-lg hover:text-gray-400 transition"
                    >
                      080-123-4567
                    </a>

                    <p className="text-sm text-gray-600 mt-2">
                      จันทร์ - ศุกร์ 09:00 - 18:00 น.
                    </p>

                  </div>

                </div>


                {/* SOCIAL */}

                <div>

                  <p className="text-xs tracking-widest uppercase text-gray-500 mb-5">
                    Follow Our Journey
                  </p>

                  <div className="flex flex-wrap gap-3">

                    {["Instagram", "Facebook", "TikTok"].map((social) => (

                      <a
                        key={social}
                        href="#"
                        className="px-6 py-3 border border-white/15 rounded-full text-sm text-gray-300 hover:bg-white hover:text-black hover:border-white transition duration-300"
                      >
                        {social}
                      </a>

                    ))}

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= STORE BANNER ================= */}

      <section className="relative py-32 md:py-40 px-6 overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1495857000853-fe46c8aefc30?w=1800&q=85"
          alt="LUNAR Watch Collection"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/75" />

        <div className="relative z-10 max-w-3xl mx-auto text-center">

          <p className="text-xs tracking-[0.5em] uppercase text-gray-300 mb-7">
            LUNAR WATCH
          </p>

          <h2 className="text-4xl md:text-7xl font-serif font-light leading-tight">
            Your Time
            <br />
            Matters.
          </h2>

          <div className="w-16 h-px bg-white/60 mx-auto my-8" />

          <p className="text-gray-300 text-sm md:text-base leading-relaxed">
            ทุกช่วงเวลามีความหมาย
            <br />
            เลือกนาฬิกาที่สะท้อนความเป็นตัวคุณ
          </p>

        </div>

      </section>


      <Footer />

    </main>
  );
}
