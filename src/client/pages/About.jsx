// import React from 'react'

// const About = () => {
//   return (
//     <div>
//       About Page
//     </div>
//   )
// }

// export default About


import React from 'react'
import { Link } from 'react-router-dom'
import { ShieldCheck, Truck, RefreshCw, Headphones, ArrowRight } from 'lucide-react'

const About = () => {
  const values = [
    {
      icon: ShieldCheck,
      title: 'Quality Guaranteed',
      description: 'Every product is carefully selected and quality-checked before it gets to you.',
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'We deliver across Nigeria quickly and reliably, right to your doorstep.',
    },
    {
      icon: RefreshCw,
      title: 'Easy Returns',
      description: 'Not satisfied? We make returns and exchanges simple and stress-free.',
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Our team is always available to help you with any questions or concerns.',
    },
  ]

  return (
    <div className="flex flex-col">

      {/* ── Hero ── */}
      <section className="relative bg-dark text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, #C9A84C 0%, transparent 60%)' }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex flex-col gap-5 max-w-2xl">
          <span className="text-gold text-sm font-semibold tracking-widest uppercase">
            About Us
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold font-heading leading-tight">
            We Live and <br /> Breathe Style.
          </h1>
          <p className="text-muted text-base sm:text-lg leading-relaxed max-w-xl">
            DripVault was born from a passion for sharp dressing and athletic excellence. We curate the best jerseys, gym wear, sportswear and male fashion so you always look and feel your best.
          </p>
        </div>
      </section>

      {/* ── Our Story ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-5">
            <span className="text-gold text-xs font-semibold tracking-widest uppercase">Our Story</span>
            <h2 className="text-3xl font-bold font-heading text-dark leading-snug">
              Built for Men Who Mean Business
            </h2>
            <p className="text-muted text-sm leading-relaxed">
              DripVault started as a small idea — to create a one-stop destination for men who take their appearance seriously. Whether you're hitting the gym, watching the game, or stepping out in style, we've got you covered.
            </p>
            <p className="text-muted text-sm leading-relaxed">
              We source premium products across jerseys, gym wear, sportswear and fashion, making sure every item meets our standard before it reaches your hands. Quality isn't just a promise — it's our foundation.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors duration-200 w-fit"
            >
              Shop Now <ArrowRight size={16} />
            </Link>
          </div>

          {/* Image */}
          <div className="rounded-3xl overflow-hidden h-[380px]">
            <img
              src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800"
              alt="About DripVault"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="bg-surface py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 flex flex-col gap-2">
            <span className="text-gold text-xs font-semibold tracking-widest uppercase">Why Choose Us</span>
            <h2 className="text-2xl font-bold font-heading text-dark">What Sets Us Apart</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, description }) => (
              <div key={title} className="bg-white border border-border rounded-2xl p-6 flex flex-col gap-4">
                <div className="w-11 h-11 rounded-xl bg-gold/10 flex items-center justify-center">
                  <Icon size={22} className="text-gold" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-dark">{title}</h3>
                  <p className="text-xs text-muted mt-1 leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="relative bg-dark rounded-3xl overflow-hidden px-8 py-14 flex flex-col items-center text-center gap-5">
          <div
            className="absolute inset-0 opacity-10"
            style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #C9A84C 0%, transparent 70%)' }}
          />
          <span className="relative text-gold text-xs font-semibold tracking-widest uppercase">
            Ready to Drip?
          </span>
          <h2 className="relative text-3xl sm:text-4xl font-bold font-heading text-white max-w-lg">
            Explore Our Latest Collection
          </h2>
          <p className="relative text-muted text-sm max-w-md">
            From jerseys to gym wear — find everything you need to stay sharp and stay ready.
          </p>
          <Link
            to="/shop"
            className="relative inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
          >
            Shop Now <ArrowRight size={16} />
          </Link>
        </div>
      </section>

    </div>
  )
}

export default About
