export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-black to-zinc-900">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-500/10 via-transparent to-transparent"></div>
        
        <div className="container mx-auto px-6 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight tracking-tight">
                Step Into
                <span className="block text-amber-500 drop-shadow-[0_0_30px_rgba(251,191,36,0.3)]">
                  Excellence
                </span>
              </h1>
              <p className="text-xl text-zinc-400 max-w-lg leading-relaxed">
                Discover premium footwear crafted for those who refuse to compromise on style and comfort.
              </p>
              <div className="flex gap-4">
                <button className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-black font-bold rounded-2xl transition-all duration-300 shadow-[0_0_40px_rgba(251,191,36,0.3)] hover:shadow-[0_0_60px_rgba(251,191,36,0.5)]">
                  Shop Collection
                </button>
                <button className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-2xl transition-all duration-300 border border-white/10">
                  Learn More
                </button>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-amber-500/20 blur-3xl rounded-full"></div>
              <img
                src="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80"
                alt="Premium Sneakers"
                className="relative rounded-3xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-4">Featured Collection</h2>
            <p className="text-zinc-400 text-lg">Handpicked styles for the modern trendsetter</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Product Card 1 */}
            <div className="group bg-gradient-to-br from-zinc-900 to-zinc-950 rounded-3xl p-8 border border-white/5 hover:border-amber-500/30 transition-all duration-500 hover:shadow-[0_0_50px_rgba(251,191,36,0.2)]">
              <div className="overflow-hidden rounded-2xl mb-6">
                <img
                  src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80"
                  alt="Classic White Sneakers"
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Urban Runner</h3>
              <p className="text-zinc-400 mb-4">Classic white minimalist design</p>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-amber-500">$189</span>
                <button className="px-6 py-3 bg-white/5 hover:bg-amber-500 hover:text-black text-white rounded-xl transition-all duration-300 font-semibold">
                  Add to Cart
                </button>
              </div>
            </div>

            {/* Product Card 2 */}
            <div className="group bg-gradient-to-br from-zinc-900 to-zinc-950 rounded-3xl p-8 border border-white/5 hover:border-amber-500/30 transition-all duration-500 hover:shadow-[0_0_50px_rgba(251,191,36,0.2)]">
              <div className="overflow-hidden rounded-2xl mb-6">
                <img
                  src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80"
                  alt="High Top Sneakers"
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Street Elite</h3>
              <p className="text-zinc-400 mb-4">Premium high-top performance</p>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-amber-500">$249</span>
                <button className="px-6 py-3 bg-white/5 hover:bg-amber-500 hover:text-black text-white rounded-xl transition-all duration-300 font-semibold">
                  Add to Cart
                </button>
              </div>
            </div>

            {/* Product Card 3 */}
            <div className="group bg-gradient-to-br from-zinc-900 to-zinc-950 rounded-3xl p-8 border border-white/5 hover:border-amber-500/30 transition-all duration-500 hover:shadow-[0_0_50px_rgba(251,191,36,0.2)]">
              <div className="overflow-hidden rounded-2xl mb-6">
                <img
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80"
                  alt="Red Nike Shoes"
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Bold Statement</h3>
              <p className="text-zinc-400 mb-4">Eye-catching athletic style</p>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-amber-500">$219</span>
                <button className="px-6 py-3 bg-white/5 hover:bg-amber-500 hover:text-black text-white rounded-xl transition-all duration-300 font-semibold">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-gradient-to-b from-transparent to-amber-500/5">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center mx-auto border border-amber-500/20">
                <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white">Premium Quality</h3>
              <p className="text-zinc-400">Crafted with the finest materials for lasting durability</p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center mx-auto border border-amber-500/20">
                <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white">Fast Delivery</h3>
              <p className="text-zinc-400">Free shipping on orders over $100</p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center mx-auto border border-amber-500/20">
                <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white">Easy Returns</h3>
              <p className="text-zinc-400">30-day hassle-free return policy</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <div className="container mx-auto">
          <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-3xl p-16 text-center shadow-[0_0_80px_rgba(251,191,36,0.3)]">
            <h2 className="text-5xl font-bold text-black mb-6">Join the Movement</h2>
            <p className="text-xl text-black/80 mb-8 max-w-2xl mx-auto">
              Sign up for exclusive access to new releases, special offers, and insider updates.
            </p>
            <div className="flex gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-xl bg-black/10 border border-black/20 text-black placeholder-black/50 focus:outline-none focus:border-black/40"
              />
              <button className="px-8 py-4 bg-black hover:bg-black/90 text-white font-bold rounded-xl transition-all duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="container mx-auto text-center">
          <p className="text-zinc-500">© 2024 Premium Shoes. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
