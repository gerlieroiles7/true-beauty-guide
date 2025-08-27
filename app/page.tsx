'use client';
import Image from "next/image"
import {
  Shield,
  Download,
  Clock,
  Star,
  Award,
  Users,
  Heart,
  Sparkles,
  Gift,
  BookOpen,
  ClipboardList,
  GraduationCap,
  CalendarCheck,
  Droplet,
  AlarmClock
} from "lucide-react";

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

export default function LandingPage() {
  // Shopify checkout function - redirects to the actual checkout page
  const handleShopifyCheckout = () => {
    // Redirect to Shopify checkout
    window.location.href = "https://qxbhis-ap.myshopify.com/cart/42569729048665:1?channel=buy_button";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cream-50 via-white to-rose-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md border-b border-gold-200 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto max-w-5xl px-4 py-4 md:py-8">
                      <div className="flex justify-between items-center">
              <div className="flex items-center ml-2 md:ml-4 lg:-ml-8 xl:-ml-16">
                <h1 className="text-xl md:text-2xl lg:text-3xl font-serif text-charcoal-800 tracking-wide header-3d">True Beauty Guide</h1>
              </div>
              <div className="flex items-center gap-2 md:gap-4">
                <Badge variant="secondary" className="bg-rose-100 text-rose-800 border-rose-300 px-2 md:px-4 py-1 md:py-2 shadow-sm text-xs md:text-sm">
                  "If You Know, You Know"
                </Badge>
              </div>
            </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 md:py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gold-50/30 to-rose-50/30"></div>
        <div className="container mx-auto max-w-5xl relative">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start justify-center pt-0">
            <div className="space-y-4 text-center lg:text-left">
              <div className="space-y-4 md:space-y-6">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl font-serif text-charcoal-800 leading-tight tracking-tight hero-3d">
                   <span className="text-gold-600 italic">$2,700 Skincare:</span><br />
                   Recreated in Your<br />
                   Kitchen for <span className="text-rose-600">$47</span>
                </h1>
                                <p className="text-base sm:text-lg md:text-xl lg:text-lg text-charcoal-600 leading-relaxed font-light">
                 Luxury routines. Real ingredients. No toxins. No gatekeeping.<br />
                 This 110-page guide shows you how to create premium-quality<br />
                 skincare with proven recipes, clean ingredients, and routines by<br />
                 decade—without the industry markup. 
 
 
                </p>
                
              </div>

<div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-gold-200 shadow-xl tech-card mt-12 md:mt-20">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3 md:gap-y-4 gap-x-4 md:gap-x-8 text-sm md:text-base lg:text-sm text-charcoal-600">
    <div className="flex items-center gap-2 md:gap-3">
      <Download className="w-5 h-5 md:w-6 md:h-6 lg:w-5 lg:h-5 text-gold-600" />
      <span className="text-sm md:text-base lg:text-sm">Instant Digital Download</span>
    </div>
    <div className="flex items-center gap-2 md:gap-3">
      <Clock className="w-5 h-5 md:w-6 md:h-6 lg:w-5 lg:h-5 text-gold-600" />
      <span className="text-sm md:text-base lg:text-sm">110-Page Comprehensive Guide</span>
    </div>
    
    <div className="flex items-center gap-2 md:gap-3">
      <Gift className="w-5 h-5 md:w-6 md:h-6 lg:w-5 lg:h-5 text-gold-600" />
      <span className="text-sm md:text-base lg:text-sm">Luxury Dupe Recipes Included</span>
    </div>
    <div className="flex items-center gap-2 md:gap-3">
      <Shield className="w-5 h-5 md:w-6 md:h-6 lg:w-5 lg:h-5 text-gold-600" />
      <span className="text-sm md:text-base lg:text-sm">30-Day Money-Back Promise</span>
    </div>
  </div>
</div>


                            <div className="space-y-4 md:space-y-6 mt-12 md:mt-16">
                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white px-4 md:px-6 lg:px-12 py-3 md:py-4 lg:py-6 text-lg md:text-xl lg:text-xl font-semibold rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 border border-rose-400 tech-button"
                  id="buy-now-btn"
                  onClick={handleShopifyCheckout}
                >
                  Get the Full Guide Now - $47
                </Button>
                <p className="text-sm text-center md:text-left text-charcoal-600 mt-2">
  
</p>

                <div className="text-center md:text-left">
                  <p className="text-sm md:text-base lg:text-sm text-charcoal-500 mb-2">
                    ✨ Instant access • No subscriptions • One-time investment • 30-day guarantee
                  </p>
                  
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-gold-200/50 to-rose-200/50 rounded-3xl blur-3xl"></div>
              <div className="relative bg-gradient-to-br from-white via-cream-50 to-gold-50 rounded-3xl p-4 md:p-8 shadow-2xl border border-gold-200 tech-card-3d">
                <Image
                  src="/images/Image1-Hero.png"
                  alt="The True Beauty Guide - Luxury DIY Skincare Secrets"
                  width={600}
                  height={700}
                  className="w-full h-auto rounded-2xl shadow-xl border border-gold-100"
                />
               
               
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem/Agitation Section */}
      <section className="py-12 md:py-20 bg-gradient-to-r from-charcoal-900 to-charcoal-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1200')] opacity-5"></div>
        <div className="container mx-auto px-4 max-w-5xl relative">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-serif mb-4 md:mb-6 text-gold-300 section-header-3d">
              The $2.7 Billion Beauty Industry Secret They Don't Want You to Know
            </h2>
            <p className="text-xs md:text-sm text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Every month, you walk into Sephora, Ulta, or scroll online — hoping this time, the serum, the cream, the promise will finally deliver. But year after year, the results don't match the receipts. This guide exists to break that cycle. 

            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white tech-card-dark">
              <CardContent className="p-4 md:p-6 text-center">
                <div className="text-2xl md:text-3xl font-bold text-rose-400 mb-2 md:mb-3 stat-3d">$127 / month</div>
                <p className="text-sm md:text-base font-semibold mb-2">Average Skincare Spending</p>
                <p className="text-gray-300 text-xs">That's more than S1,500 a year — and for many women buying luxury skincare, it's over 52,700 annually on products that rarely live up to tho hypo. </p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white tech-card-dark">
              <CardContent className="p-4 md:p-6 text-center">
                <div className="text-2xl md:text-3xl font-bold text-gold-400 mb-2 md:mb-3 stat-3d">73% of Women</div>
                <p className="text-sm md:text-base font-semibold mb-2">Say Their Skincare Isn't Working </p>
                <p className="text-gray-300 text-xs">Despite loyal routines, expensive serums, ano glowing reviews, most women still feel underwhelmed by their results. </p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white tech-card-dark">
              <CardContent className="p-4 md:p-6 text-center">
                <div className="text-2xl md:text-3xl font-bold text-rose-400 mb-2 md:mb-3 stat-3d">Up to 12x Markup</div>
                <p className="text-sm md:text-base font-semibold mb-2">On Luxury Skincare Products</p>
                <p className="text-gray-300 text-xs">That $300 cream? It likely cost less than $10 to make. You're paying for packaging, influencers, and marketing — not better skin.</p>
              </CardContent>
            </Card>
          </div>

          <div className="bg-gradient-to-r from-rose-900/50 to-gold-900/50 rounded-3xl p-6 md:p-12 border border-gold-500/30 tech-card-3d">
            <h3 className="text-2xl md:text-3xl font-serif text-gold-300 mb-4 md:mb-6 text-center subsection-header-3d">Sound Familiar?</h3>
            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
              <div className="space-y-3 md:space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-rose-400 rounded-full mt-3 flex-shrink-0"></div>
                  <p className="text-gray-200 text-xs">
                    You've spent hundreds (maybe thousands) on skincare products that promised the world but delivered
                    disappointment
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-rose-400 rounded-full mt-3 flex-shrink-0"></div>
                  <p className="text-gray-200 text-xs">
                    Your bathroom cabinet is a graveyard of half-used serums, creams, and treatments that didn't work
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-rose-400 rounded-full mt-3 flex-shrink-0"></div>
                  <p className="text-gray-200 text-xs">
                    You feel guilty every time you buy another expensive product, knowing you're probably wasting money
                    again
                  </p>
                </div>
              </div>
              <div className="space-y-3 md:space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-gold-400 rounded-full mt-3 flex-shrink-0"></div>
                  <p className="text-gray-200 text-xs">
                    You're tired of reading ingredient lists that look like chemistry experiments
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-gold-400 rounded-full mt-3 flex-shrink-0"></div>
                  <p className="text-gray-200 text-xs">
                    You want beautiful skin but refuse to go into debt for your skincare routine
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-gold-400 rounded-full mt-3 flex-shrink-0"></div>
                  <p className="text-gray-200 text-xs">
                    Deep down, you suspect there has to be a better, more affordable way
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Love Letter Section */}
      <section className="pt-20 md:pt-40 pb-16 md:pb-24 px-4 bg-gradient-to-br from-cream-50 to-rose-50 relative">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=600&width=800')] opacity-5"></div>
        <div className="container mx-auto max-w-4xl relative">
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 md:p-12 shadow-2xl border border-gold-200 relative tech-card-3d">
            <div className="absolute -top-4 md:-top-6 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-rose-500 to-gold-500 text-white px-4 md:px-8 py-2 md:py-3 rounded-2xl font-serif text-sm md:text-lg shadow-lg tech-badge">
              <Heart className="w-4 md:w-5 h-4 md:h-5 inline mr-2" />A Personal Letter to You
            </div>

            <div className="mt-6 md:mt-8 space-y-4 md:space-y-6 text-charcoal-700 leading-relaxed">
              <p className="text-lg md:text-xl font-serif text-charcoal-800 italic text-center letter-header-3d">
                "Dear Beautiful Soul,"
              </p>

              <p className="text-xs md:text-sm">
                I see you. I see you standing in the skincare aisle, overwhelmed by choices, reading labels, calculating
                costs in your head. I see the hope in your eyes when you pick up that new serum, and I see the
                disappointment when it doesn't deliver the transformation you were promised.
              </p>

              <p className="text-xs md:text-sm">
                <strong>You deserve better.</strong> You deserve to feel confident in your own skin without having to
                choose between beautiful skin and financial security. You deserve to know the secrets that luxury brands
                have been keeping from you for decades.
              </p>

              <div className="bg-gradient-to-r from-gold-50 to-rose-50 rounded-2xl p-4 md:p-8 border-l-4 border-gold-400 my-6 md:my-8 tech-card">
                <p className="text-xs md:text-sm italic text-charcoal-800">
                  "What if I told you that the most expensive face cream at Nordstrom contains the same active
                  ingredients as a recipe you can make in your kitchen for under $5? What if the secret to radiant skin
                  isn't locked away in some Swiss laboratory, but sitting in your pantry right now?"
                </p>
              </div>

              <p className="text-xs md:text-sm">
                For 15 years, I've worked behind the scenes in the beauty industry. I've seen the markup sheets. I've
                watched companies take 50-cent ingredients and sell them to you for $150. I've seen the marketing
                meetings where they decide how to make you feel inadequate so you'll buy more.
              </p>

              <p className="text-xs md:text-sm">
                <strong>Enough is enough.</strong>
              </p>

              <p className="text-xs md:text-sm">
                You are not a walking credit card. You are a beautiful, intelligent woman who deserves to know the
                truth. You deserve to have glowing, healthy skin without sacrificing your financial peace of mind. You
                deserve to feel empowered, not exploited.
              </p>

              <p className="text-xs md:text-sm">
                This guide isn't just about skincare recipes. It's about reclaiming your power. It's about saying "no"
                to an industry that profits from your insecurities and "yes" to a more authentic, affordable way to care
                for yourself.
              </p>

              <p className="text-xs md:text-sm">
                <strong>You are worth it. Your skin is worth it. Your financial freedom is worth it.</strong>
              </p>

              <p className="text-xs md:text-sm">
                And today, for less than the cost of a single department store moisturizer, you can have it all.
              </p>

              <div className="text-center mt-16 md:mt-24">
                <p className="text-base md:text-lg font-serif text-charcoal-800 italic">With love and light,</p>
                <div className="mt-4">
                  <Image
                    src="/images/placeholder.svg.png"
                    alt="Jessica Lee Signature"
                    width={200}
                    height={80}
                    className="mx-auto"
                  />
                </div>
                
                <p className="text-xs text-charcoal-600 mt-4">The True Beauty Guide Research Team</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Enhanced */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 bg-gold-100 text-gold-800 px-4 md:px-6 py-2 md:py-3 rounded-2xl text-xs font-medium border border-gold-200 mb-4 md:mb-6 tech-badge">
              <Award className="w-4 md:w-5 h-4 md:h-5" />
              Marketplace Voices
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-serif text-charcoal-800 mb-4 md:mb-6 section-header-3d">
            You're Not the Only One Feeling Duped by<br />
            Luxury Skincare
            </h2>
            
            <p className="text-xs md:text-sm text-charcoal-600 max-w-3xl mx-auto">
              Influencers, department-store creams, and buzzy serums have left thousands of women disappointed—and hundreds of dollars poorer. Here's what real voices are saying:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16">
         <Card className="border-gold-200 shadow-xl bg-gradient-to-br from-white to-cream-50 tech-card-3d">
  <CardContent className="p-4 md:p-8">
    

    <p className="text-charcoal-600 mb-6 text-sm leading-relaxed text-center">
      “I wasted around $2,500 on skincare products but ended up with breakouts and damaged skin.”
    </p>

    <div className="flex items-center gap-4">
      <Image
        src="/testimonials/NewYorkPost.png"
        alt="New York Post"
        width={48}
        height={48}
        className="rounded-full border border-gold-100 shadow-md"
      />
      <div>
        <p className="font-bold text-charcoal-800 text-sm">New York Post</p>
        <p className="text-xs text-charcoal-500">(On an influencer’s expensive routine)</p>
      </div>
    </div>
  </CardContent>
</Card>

           <Card className="border-gold-200 shadow-xl bg-gradient-to-br from-white to-cream-50 tech-card-3d">
  <CardContent className="p-8">
   

    <p className="text-charcoal-600 mb-6 text-sm leading-relaxed text-center">
    “Skincare companies thrive on insecurity… targeting pre-teens with aggressive marketing.”
    </p>

    <div className="flex items-center gap-4">
      <Image
        src="/testimonials/vox.png"
        alt="Vox"
        width={48}
        height={48}
        className="rounded-full border border-gold-100 shadow-md"
      />
      <div>
        <p className="font-bold text-charcoal-800 text-sm">Vox</p>
        <p className="text-xs text-charcoal-500">(on brands selling fear over follow‑through)</p>
      </div>
    </div>
  </CardContent>
</Card>

          <Card className="border-gold-200 shadow-xl bg-gradient-to-br from-white to-cream-50 tech-card-3d">
  <CardContent className="p-8">
   

    <p className="text-charcoal-600 mb-6 text-sm leading-relaxed text-center">
    “I spent about $860 in one month on skincare alone… it wasn’t enough—every new product felt necessary.”
    </p>

    <div className="flex items-center gap-4">
      <Image
        src="/testimonials/riceMedia.png"
        alt="RIce Media"
        width={48}
        height={48}
        className="rounded-full border border-gold-100 shadow-md"
      />
      <div>
        <p className="font-bold text-charcoal-800 text-sm">RICE Media</p>
        <p className="text-xs text-charcoal-500">(on TikTok-fueled beauty pressure)</p>
       
      </div>
    </div>
  </CardContent>
</Card>
          </div>

          {/* Before/After Style Results */}
          <div className="bg-gradient-to-r from-gold-50 to-rose-50 rounded-3xl p-12 border border-gold-200 tech-card-3d">
            <h3 className="text-3xl font-serif text-charcoal-800 text-center mb-12 subsection-header-3d">
            Our Promised Transformation
            </h3>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-red-200 tech-card">
                  <h4 className="text-lg font-bold text-red-700 mb-4">BEFORE: The Expensive Skincare Trap</h4>
                  <ul className="space-y-3 text-charcoal-700">
                    <li className="flex items-start gap-3">
                      <span className="text-red-500 font-bold">✗</span>
                      <span className="text-xs">Spending $200-400+ monthly on skincare</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-red-500 font-bold">✗</span>
                      <span className="text-xs">Bathroom full of half-used products</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-red-500 font-bold">✗</span>
                      <span className="text-xs">Skin still not where you want it</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-red-500 font-bold">✗</span>
                      <span className="text-xs">Feeling guilty about skincare spending</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-200 tech-card">
                  <h4 className="text-lg font-bold text-green-700 mb-4">AFTER: The True Beauty Guide Way</h4>
                  <ul className="space-y-3 text-charcoal-700">
                    <li className="flex items-start gap-3">
                      <span className="text-green-500 font-bold">✓</span>
                      <span className="text-xs">Spending under $30/month on ingredients</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-green-500 font-bold">✓</span>
                      <span className="text-xs">Simple, effective routine that works</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-green-500 font-bold">✓</span>
                      <span className="text-xs">Best skin of your life</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-green-500 font-bold">✓</span>
                      <span className="text-xs">Saving $2,000+ per year</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Inside - Enhanced */}
      <section className="py-24 px-4 bg-gradient-to-br from-charcoal-50 to-gold-50">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-charcoal-800 mb-6 section-header-3d">
              Inside Your True Beauty Guide: $2,700+ Worth of Beauty Secrets
            </h2>
            <p className="text-sm text-charcoal-600 max-w-4xl mx-auto leading-relaxed">
              This isn't just another skincare guide. It's your complete transformation system - everything you need to
              create luxury-quality skincare at home for a fraction of the cost.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div className="space-y-8">
              <Card className="border-gold-200 shadow-xl bg-gradient-to-br from-white to-cream-50 tech-card-3d">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center flex-shrink-0 tech-icon">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-charcoal-800 mb-3">
                      The Luxury Dupe System: $300 Skincare for Pennies
                      </h3>
                      <p className="text-charcoal-600 leading-relaxed text-xs">
                      Get access to real at-home dupes of the most hyped luxury creams on the market — including formulas inspired by La Mer, Augustinus Bader, and other overpriced shelf candy. Each one uses simple ingredients and costs less than $3 to make. No fluff. Just savings.
                      </p>
                      <div className="mt-4 text-xs text-gold-600 font-semibold">Value: $600+ (Yours for $47)</div>
                      <p className="text-charcoal-600 leading-relaxed text-xs">
                      🧾 Based on retail prices of popular prestige skincare brands
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-gold-200 shadow-xl bg-gradient-to-br from-white to-cream-50 tech-card-3d">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-rose-600 rounded-2xl flex items-center justify-center flex-shrink-0 tech-icon">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-charcoal-800 mb-3">
                        The Kitchen is the Lab: Natural Ingredient Playbook
                      </h3>
                      <p className="text-charcoal-600 leading-relaxed text-xs">
                     Did you know honey beats hyaluronic acid in moisture retention? Or that oats outperform most commercial exfoliants? Learn the real science behind everyday kitchen staples — what works, what doesn’t, and how to mix them like a pro.
                      </p>
                      <div className="mt-4 text-xs text-gold-600 font-semibold">Value: $600+ (Yours for $47)</div>
                     <p className="text-charcoal-600 leading-relaxed text-xs">
                     📖 Includes deep dives on aloe, rosehip, turmeric, green tea, and more
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-gold-200 shadow-xl bg-gradient-to-br from-white to-cream-50 tech-card-3d">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0 tech-icon">
                      <Heart className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-charcoal-800 mb-3">
                      The Ultimate Toolkit: Equipment, Safety & Storage
                      </h3>
                      <p className="text-charcoal-600 leading-relaxed text-xs">
                      Before you ever mix a drop, we teach you what tools to use, how to sanitize them, how to store your skincare properly — and exactly what to avoid. (Hint: that cute mini fridge might be ruining your serum.)
                      </p>
                      <div className="mt-4 text-xs text-gold-600 font-semibold">Value: $300+ (Yours for $47)</div>
                      <p className="text-charcoal-600 leading-relaxed text-xs">
                      🧼 From shelf life to patch testing, this is DIY done safely and smartly
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>


                          </div>

              <div className="space-y-8 mt-8">
              <Card className="border-gold-200 shadow-xl bg-gradient-to-br from-white to-cream-50 tech-card-3d">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0 tech-icon">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-charcoal-800 mb-3">
                      Targeted Protocols by Decade: 20s to 50s+
                      </h3>
                      <p className="text-charcoal-600 leading-relaxed text-xs">
                      Your skin isn't the same at 25 as it is at 55 — and neither should your routine be. Inside, you'll find decade-specific rituals that help you prevent, repair, and glow through every stage of life.
                      </p>
                      <div className="mt-4 text-xs text-gold-600 font-semibold">Value: $500+ (Yours for $47)</div>
                      <p className="text-charcoal-600 leading-relaxed text-xs">
                      🎯 Includes anti-aging routines, firming serums, and eye lift formulas
                      </p>
                    </div>
                    
                  </div>
                </CardContent>
              </Card>

              <Card className="border-gold-200 shadow-xl bg-gradient-to-br from-white to-cream-50 tech-card-3d">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center flex-shrink-0 tech-icon">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-charcoal-800 mb-3">
                        Your Skin Barrier: Understand It. Strengthen It. Protect It.
                      </h3>
                      <p className="text-charcoal-600 leading-relaxed text-xs">
                        The secret to lasting skin health? It’s not what you add — it’s what you protect. Learn how your skin actually works, what compromises your barrier (spoiler: most luxury brands), and how to support it with ingredients you already have.
                      </p>
                      <div className="mt-4 text-xs text-gold-600 font-semibold">Value: $350+ (Yours for $47)</div>
                      <p className="text-charcoal-600 leading-relaxed text-xs">
                      🧠 Rooted in biology, not marketing gimmicks
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-gold-200 shadow-xl bg-gradient-to-br from-white to-cream-50 tech-card-3d">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center flex-shrink-0 tech-icon">
                      <Gift className="w-6 h-6 text-white" />
                    </div>
                    <div>
                                            <h3 className="text-lg font-bold text-charcoal-800 mb-3">
                       The Ritual Builder: Where Routine Becomes Power
                      </h3>
                      <p className="text-charcoal-600 leading-relaxed text-xs mt-4">
                      All the recipes in the world don’t matter unless you know when and how to use them. This final section ties it all together with checklists, habit stacks, and a custom ritual planner that works for your lifestyle — not the other way around.
                      </p>
                      <div className="mt-4 text-xs text-gold-600 font-semibold">Value: $250+ (Yours for $47)</div>
                      <p className="text-charcoal-600 leading-relaxed text-xs">
                      📋 Includes “Where Intention Becomes Action” + Your Ritual Worksheet
                      </p>
                    </div>
                  </div> 
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="bg-gradient-to-r from-gold-100 to-rose-100 rounded-3xl p-12 border-2 border-gold-300 text-center tech-card-3d">
            <h3 className="text-3xl font-serif text-charcoal-800 mb-4 subsection-header-3d">Total Value: $2700+</h3>
            <p className="text-xl text-charcoal-700 mb-6">
              Your Investment Today: <span className="text-4xl font-bold text-rose-600 price-3d">Only $47</span>
            </p>
            <p className="text-sm text-charcoal-600">
              That's less than the cost of a single department store serum - but you're getting the secrets to recreate
              dozens of luxury products for life.
            </p>
          </div>
        </div>
      </section>

      {/* Authority Section */}
      <section className="py-12 md:py-20 px-4 bg-white">
        <div className="container mx-auto max-w-5xl">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-start">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-gold-200/50 to-rose-200/50 rounded-3xl blur-2xl"></div>
              <div className="relative bg-gradient-to-br from-cream-50 to-white rounded-3xl p-4 md:p-6 shadow-2xl border border-gold-200 tech-card-3d">
                <Image
                  src="/images/Jessica Lee - Certified Holistic Aesthetician.png"
                  alt="Jessica Lee - Certified Holistic Aesthetician"
                  width={400}
                  height={500}
                  className="w-full h-auto rounded-2xl shadow-lg"
                />
               
              </div>
            </div>

            <div className="flex flex-col h-full">
              <div>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif text-charcoal-800 mb-4 md:mb-6 section-header-3d">
                Built By Beauty Insiders, Backed By Real Data
                </h2>
                <p className="text-xs md:text-sm text-charcoal-600 leading-relaxed mb-4 md:mb-6">
                <strong>Not Invented in a Lab. Built in Real Kitchens.</strong><br />
                DIY skincare built by experts, researchers, and real women who wanted better.<br /><br />

This guide isn't a theory. It's a tested system built from years of industry research, real-world experimentation, and ingredient science. We analyzed $10,000+ worth of luxury products, broke down the ingredient labels, and recreated their most effective formulas using natural, accessible alternatives.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
                <Card className="border-gold-200 bg-gradient-to-br from-gold-50 to-cream-50 tech-card h-24 md:h-24">
                  <CardContent className="p-4 md:p-6 h-full flex items-center justify-start md:justify-center">
                    <div className="flex items-center justify-start md:justify-center gap-2 md:gap-3">
                      <Award className="w-8 md:w-10 h-8 md:h-10 text-gold-600" />
                      <h3 className="font-bold text-charcoal-600 text-xs md:text-[10px]">Over 100 peer-reviewed ingredient studies reviewed</h3>
                    </div>
                   
                  </CardContent>
                </Card>

                <Card className="border-gold-200 bg-gradient-to-br from-rose-50 to-cream-50 tech-card h-24 md:h-24">
                  <CardContent className="p-4 md:p-6 h-full flex items-center justify-start md:justify-center">
                    <div className="flex items-center justify-start md:justify-center gap-2 md:gap-3">
                      <Users className="w-10 md:w-12 h-10 md:h-12 text-rose-600" />
                      <h3 className="font-bold text-charcoal-600 text-xs md:text-[10px]">Backed by cosmetic chemists, holistic estheticians, and DIY dermatology bloggers</h3>
                    </div>
                    
                  </CardContent>
                </Card>

                <Card className="border-gold-200 bg-gradient-to-br from-purple-50 to-cream-50 tech-card h-24 md:h-24">
                  <CardContent className="p-4 md:p-6 h-full flex items-center justify-start md:justify-center">
                    <div className="flex items-center justify-start md:justify-center gap-2 md:gap-3">
                      <Sparkles className="w-8 md:w-10 h-8 md:h-10 text-purple-600" />
                      <h3 className="font-bold text-charcoal-600 text-xs md:text-[10px]">$2,700 average product value reverse-engineered</h3>
                    </div>
                   
                  </CardContent>
                </Card>

                <Card className="border-gold-200 bg-gradient-to-br from-green-50 to-cream-50 tech-card h-24 md:h-24">
                  <CardContent className="p-4 md:p-6 h-full flex items-center justify-start md:justify-center">
                    <div className="flex items-center justify-start md:justify-center gap-2 md:gap-3">
                      <Heart className="w-8 md:w-10 h-8 md:h-10 text-green-600" />
                      <h3 className="font-bold text-charcoal-600 text-xs md:text-[10px]">Built for real life — not influencers</h3>
                    </div>
                  
                  </CardContent>
                </Card>
              </div>

              <div className="bg-gradient-to-r from-charcoal-800 to-charcoal-700 rounded-2xl p-6 md:p-8 text-white tech-card-3d mt-auto">
                <h3 className="text-base md:text-lg font-serif text-gold-300 mb-3 md:mb-4">OUR MISSION</h3>
                                  <p className="text-xs leading-relaxed text-gray-200">
                <strong>The beauty industry has lied to women for decades.</strong> It's built on a predatory cycle: overpriced products, pseudoscientific promises, and a system designed to keep you insecure and spending.<br /><br />

Our research team has spent years dissecting what actually works and cutting out the hype. The result? A skincare framework that delivers real results, without financial fallout.<br /><br />

<strong>No woman should have to go broke to look and feel her best.</strong>This isn't a "guide." It's a takedown. It's a system. And it's how we fight back.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Urgency/Scarcity Section */}
      <section className="py-12 md:py-20 px-4 bg-gradient-to-r from-red-50 to-rose-50 border-t-4 border-rose-400">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 md:p-12 shadow-2xl border border-rose-200 tech-card-3d">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif text-charcoal-800 mb-4 md:mb-6 section-header-3d">
            Why This System Is Only $47 (For Now)
            </h2>

            <div className="space-y-4 md:space-y-6 text-xs md:text-sm text-charcoal-700 leading-relaxed mb-6 md:mb-8">
              <p>
                <strong>Let's be frank.</strong> These formulas duplicate $300–$500 luxury products using ingredients that cost next to nothing. The kind of info brands hope you never see. The kind of knowledge they bury behind a $200 facial or some influencer's paid partnership.

              </p>

              <p>
              But we're not here to play that game.
              </p>

              <p>
              This system wasn't built for hoarding. It was built for flipping the script. No inflated markups. No industry gatekeeping. Just real skincare science, priced to dismantle the scam.
              </p>

              <div className="bg-gradient-to-r from-rose-100 to-gold-100 rounded-2xl p-4 md:p-8 border border-rose-300 tech-card">
                <h3 className="text-lg md:text-xl font-serif text-charcoal-800 mb-3 md:mb-4">This $47 Price? It's a Temporary Loophole.</h3>
                <p className="text-charcoal-700 text-xs">
                Right now, this guide is being sold at a fraction of its value. Not because it's cheap, but because too many women are still trapped in cycles of junk products, broken trust, and empty promises.<br /><br />
                </p>

                <p className="text-charcoal-700 text-xs">
                But demand is rising. Fast. And this price? It won't hold. It can't.
                </p>
              </div>

              <p>
                <strong>Stop Getting Ripped Off.</strong> Every day you wait is another overpriced serum down the drain. Another $300 jar of disappointment. Another month wasted chasing results that never come.
              </p>
              <br /><br />
              <p className="text-charcoal-700 text-xs">
              This is your reset button. For your skin. For your wallet. For good.
                </p>
            </div>

                            <Button
                  size="lg"
                  className="w-full md:w-auto bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white px-4 md:px-6 lg:px-12 py-3 md:px-6 lg:px-12 py-3 md:py-4 lg:py-6 text-sm md:text-lg lg:text-xl font-semibold rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 border border-rose-400 tech-button"
                  id="buy-now-btn"
                  onClick={handleShopifyCheckout}
                >
                  Get The System Now – Still Just $47
                </Button>
               
                <br /><br />

            <p className="text-xs text-charcoal-500">
              ⚡  Instant digital access. No subscriptions. One-time investment.
            </p>
          </div>
        </div>
      </section>

      {/* Enhanced FAQ */}
      <section className="py-12 md:py-24 px-4 bg-gradient-to-br from-charcoal-50 to-cream-50">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif text-charcoal-800 mb-4 md:mb-6 section-header-3d">Your Questions, Answered</h2>
            <p className="text-xs md:text-sm text-charcoal-600">
              Everything you need to know before transforming your skincare routine
            </p>
          </div>

          <div className="space-y-4 md:space-y-6">
            <Card className="border-gold-200 shadow-lg tech-card-3d">
              <CardContent className="p-4 md:p-8">
                <h3 className="text-base md:text-lg font-bold text-charcoal-800 mb-3 md:mb-4">
                "Will these DIY products really work as well as my $200 serum?"
                </h3>
                <p className="text-charcoal-600 leading-relaxed text-xs">
                Our La Mer-inspired recipe includes the same active compounds found in the $300 original, but costs under $5 to make. These formulas avoid the fillers and preservatives that dilute expensive brands, so you get fresher, more potent results.
                </p>
              </CardContent>
            </Card>

            <Card className="border-gold-200 shadow-lg tech-card-3d">
              <CardContent className="p-4 md:p-8">
                <h3 className="text-base md:text-lg font-bold text-charcoal-800 mb-3 md:mb-4">
                "I have sensitive skin…are these recipes safe for me?"
                </h3>
                <p className="text-charcoal-600 leading-relaxed text-xs">
                Yes! Natural ingredients are often gentler than synthetic ones. The guide includes ingredient substitutions, patch testing tips, and formulation notes for sensitive skin. You're in control of what goes on your skin. No preservatives, no harsh chemicals.
                </p>
              </CardContent>
            </Card>

            <Card className="border-gold-200 shadow-lg tech-card-3d">
              <CardContent className="p-4 md:p-8">
                <h3 className="text-base md:text-lg font-bold text-charcoal-800 mb-3 md:mb-4">
                "How much money will I actually save?"
                </h3>
                <p className="text-charcoal-600 leading-relaxed text-xs">
                The average woman spends $127 per month on skincare. That's over $1,500 a year! With these recipes, most people spend just $20–30 a month on ingredients. That's a savings of $1,000+ a year, easily. And that's just the basics. When you factor in luxury products, facials, and dermatologist visits, the savings can climb to $2,700 or more…all while getting results that are better than the expensive stuff.
                </p>
              </CardContent>
            </Card>

            <Card className="border-gold-200 shadow-lg tech-card-3d">
              <CardContent className="p-4 md:p-8">
                <h3 className="text-base md:text-lg font-bold text-charcoal-800 mb-3 md:mb-4">"What if I'm not satisfied with the results?"</h3>
                <p className="text-charcoal-600 leading-relaxed text-xs">
                We're confident you'll love the results. Try the recipes, calculate your savings, and if you're not thrilled, email us within 30 days for a full refund. No questions asked. You'll keep the guide and the recipes.
                </p>
              </CardContent>
            </Card>

        
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-12 md:py-24 px-4 bg-gradient-to-br from-gold-600 via-rose-600 to-purple-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1200')] opacity-10"></div>
        <div className="container mx-auto max-w-5xl text-center relative">
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif mb-6 md:mb-8 leading-tight final-header-3d">
            Your Skin Transformation Starts Right Now
          </h2>

          <p className="text-lg md:text-xl mb-6 md:mb-8 opacity-95 max-w-3xl mx-auto leading-relaxed">
          Stop letting Big Beauty profit off your insecurities. Take back control of your skin — and your spending
          </p>

                      <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 md:p-12 shadow-2xl max-w-2xl mx-auto mb-8 md:mb-12 text-charcoal-800 tech-card-3d">
                            <h3 className="text-2xl md:text-3xl font-serif mb-4 md:mb-6 subsection-header-3d">The Complete Transformation Package</h3>
              <div className="space-y-3 md:space-y-4 text-left">
               
             <div className="flex items-center justify-between py-2 border-b border-gray-200">
                 <span className="font-bold text-base md:text-lg">What You Get</span>
                 <span className="font-bold text-base md:text-lg">Real-World Value</span>
               </div>
                               <div className="py-2 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="text-xs md:text-sm font-bold">The 110-Page Comprehensive Guide</span>
                    <span className="font-bold text-base md:text-lg">$297</span>
                  </div>
                  <p className="text-xs text-charcoal-600 mt-1">Proven routines, ingredient science, step-by-step recipes</p>
                </div>
              
                              <div className="py-2 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="text-xs md:text-sm font-bold">Luxury Dupe Recipes</span>
                    <span className="font-bold text-base md:text-lg">$800</span>
                  </div>
                  <p className="text-xs text-charcoal-600 mt-1">DIY versions of $300+ creams, serums & masks</p>
                </div>
                              <div className="py-2 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="text-xs md:text-sm font-bold">Kitchen Pharmacy Ingredient Deep-Dive</span>
                    <span className="font-bold text-base md:text-lg">$500</span>
                  </div>
                  <p className="text-xs text-charcoal-600 mt-1">Natural ingredients that outperform industry standards</p>
                </div>
                              <div className="py-2 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="text-xs md:text-sm font-bold">Age-Specific Routines</span>
                    <span className="font-bold text-base md:text-lg">$600</span>
                  </div>
                  <p className="text-xs text-charcoal-600 mt-1">Custom protocols for your 20s, 30s, 40s, 50s+</p>
                </div>
              <div className="py-2 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="text-xs md:text-sm font-bold">Sensitive Skin Modifications</span>
                  <span className="font-bold text-base md:text-lg">$300</span>
                </div>
                <p className="text-xs text-charcoal-600 mt-1">Safe alternatives, patch testing, and more</p>
              </div>
              
              <div className="flex items-center justify-between py-3 text-base md:text-lg font-bold">
                <span>Total Value:</span>
                <span className=" text-gray-500">$2,497+</span>
              </div>
              <div className="text-center py-3 md:py-4 bg-gradient-to-r from-rose-100 to-gold-100 rounded-2xl">
                <div className="text-2xl md:text-3xl font-bold text-rose-600 mb-1 md:mb-2 price-3d">Your Investment Today: Only $47</div>
                <div className="text-xs text-charcoal-600">That's 98% OFF the retail value</div>
              </div>
            </div>
          </div>

          <div className="space-y-4 md:space-y-6">
            <Button
              size="lg"
              onClick={handleShopifyCheckout}
              className="bg-white text-charcoal-800 hover:bg-cream-50 px-4 md:px-8 lg:px-16 py-4 md:py-6 lg:py-8 text-sm md:text-lg lg:text-2xl font-bold rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 border-4 border-gold-300 tech-button w-full md:w-auto"
            >
              Download Your Beauty Guide Now - Just $47
            </Button>

            <div className="flex justify-center items-center gap-4 md:gap-8 text-xs md:text-sm opacity-95 flex-wrap">
              <div className="flex items-center gap-2">
                <Shield className="w-4 md:w-6 h-4 md:h-6" />
                <span>30-Day Money-Back Guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <Download className="w-4 md:w-6 h-4 md:h-6" />
                <span>Instant Digital Download</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-4 md:w-6 h-4 md:h-6" />
                <span>Join The Movement</span>
              </div>
            </div>

            <p className="text-xs md:text-sm opacity-90 max-w-2xl mx-auto">
              <strong>Remember:</strong> Every day you wait is another $300 serum that doesn't work.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 md:py-12 px-4 bg-charcoal-900 text-charcoal-300">
  <div className="container mx-auto max-w-4xl">
    <div className="text-center space-y-4 md:space-y-6">
      <div className="flex items-center justify-center gap-3 mb-4 md:mb-6">
        <h3 className="text-xl md:text-2xl font-serif text-white">The True Beauty Guide</h3>
      </div>

      <Separator className="bg-charcoal-700" />

      <div className="grid md:grid-cols-3 gap-6 md:gap-8 text-xs">
        <div>
          <h4 className="font-semibold text-white mb-2 md:mb-3">Contact</h4>
          <p>support@truebeautyguide.com</p>
          <p>Customer Service Available 24/7</p>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-2 md:mb-3">Guarantee</h4>
          <p>30-Day Money-Back Promise</p>
          <p>No Questions Asked</p>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-2 md:mb-3">Secure</h4>
          <p>256-Bit SSL Encryption</p>
          <p>Your Information is Protected</p>
        </div>
      </div>

      <Separator className="bg-charcoal-700" />

     

      {/* Copyright & Disclaimer */}
      <div className="space-y-3 md:space-y-4">
        <p className="text-center text-xs md:text-sm">© 2025 The True Beauty Guide. All rights reserved.</p>
        <p className="text-xs opacity-75 max-w-2xl mx-auto">
          This product is not intended to diagnose, treat, cure, or prevent any disease. Individual results may
          vary. The testimonials presented are individual experiences and are not intended to represent or
          guarantee that anyone will achieve the same or similar results. Always consult with a healthcare
          professional before starting any new skincare routine.
        </p>
      </div>
    </div>
  </div>
</footer>




    </div>
  )
}
