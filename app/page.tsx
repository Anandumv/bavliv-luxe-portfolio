"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, MapPin, ExternalLink, Shirt, Users, Scissors, Sparkles, Menu, X } from "lucide-react"
import { useState } from "react"

export default function BavlivLuxePortfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-xl sm:text-2xl font-bold text-gray-900">BAVLIV LUXE</div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              <Link href="#story" className="text-gray-600 hover:text-gray-900 transition-colors">
                Our Journey
              </Link>
              <Link href="#founders" className="text-gray-600 hover:text-gray-900 transition-colors">
                Founders
              </Link>
              <Link href="#services" className="text-gray-600 hover:text-gray-900 transition-colors">
                Services
              </Link>
              <Link href="#contact" className="text-gray-600 hover:text-gray-900 transition-colors">
                Contact
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-gray-900 transition-colors"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-lg">
              <div className="px-4 py-4 space-y-4">
                <Link 
                  href="#story" 
                  className="block text-gray-600 hover:text-gray-900 transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Our Journey
                </Link>
                <Link 
                  href="#founders" 
                  className="block text-gray-600 hover:text-gray-900 transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Founders
                </Link>
                <Link 
                  href="#services" 
                  className="block text-gray-600 hover:text-gray-900 transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Services
                </Link>
                <Link 
                  href="#contact" 
                  className="block text-gray-600 hover:text-gray-900 transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-24 bg-white relative">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-[70vh] lg:min-h-[80vh]">
            {/* Left Side - Both Founders Together */}
            <div className="text-center lg:text-left order-2 lg:order-1">
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 mx-auto lg:mx-0 mb-6 lg:mb-8">
                {/* Luxury frame effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-transparent rounded-lg"></div>
                <div className="absolute inset-0 border-2 border-amber-500/30 rounded-lg"></div>
                
                <Image
                  src="/images/founders.jpg"
                  alt="Sreenath Mikhael & Hiba Bava - Co-founders of BAVLIV LUXE PRIVATE LIMITED"
                  width={384}
                  height={384}
                  className="rounded-lg object-cover shadow-2xl w-full h-full relative z-10"
                  priority
                />
                
                {/* Luxury overlay elements */}
                <div className="absolute top-4 right-4 z-20">
                  <div className="w-3 h-3 bg-amber-500 rounded-full shadow-lg"></div>
                </div>
                <div className="absolute bottom-4 left-4 z-20">
                  <div className="w-2 h-8 bg-amber-500 rounded-full shadow-lg"></div>
                </div>
                
                {/* Professional caption overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 rounded-b-lg">
                  <p className="text-white text-xs sm:text-sm font-light">Co-Founders & Creative Directors</p>
                </div>
              </div>
            </div>

            {/* Right Side - Brand Identity */}
            <div className="text-center lg:text-left order-1 lg:order-2 bg-white p-4 sm:p-6 lg:p-8 rounded-lg">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 lg:mb-6 leading-tight">
                BAVLIV LUXE
                <span className="block text-lg sm:text-xl font-normal text-gray-600 mt-2">PRIVATE LIMITED</span>
                <span className="block text-sm sm:text-base font-light text-amber-600 mt-1">Premium Fashion Solutions</span>
              </h1>
              <div className="space-y-3 lg:space-y-4 mb-6 lg:mb-8">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Sreenath Mikhael & Hiba Bava</h2>
                <p className="text-base sm:text-lg text-amber-600 font-semibold">Co-Founders & Creative Directors</p>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  Premium Fashion Solutions & Bespoke Styling Services specializing in personalized wardrobe styling,
                  tailoring fashion to individuality with precision and professionalism.
                </p>
                
                {/* Luxury fashion highlights */}
                <div className="flex flex-wrap gap-2 mt-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                    ✨ Bespoke Tailoring
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    🎨 Personal Styling
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                    👔 Luxury Tuxedos
                  </span>
                </div>
              </div>
                              <Link href="#legal">
                  <Button size="lg" className="bg-gray-900 hover:bg-gray-800 text-white px-6 sm:px-8 py-3 w-full sm:w-auto">
                    <ExternalLink className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                    View Company Information
                  </Button>
                </Link>
                
                {/* Professional styling note */}
                <div className="mt-4 text-xs text-gray-500 italic">
                  * Professional styling consultation available for all photography sessions
                </div>
            </div>
          </div>
        </div>
        
        {/* Decorative separator */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-50 to-transparent"></div>
      </section>

      {/* Section Separator */}
      <div className="bg-gray-50 py-8 sm:py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-center space-x-4">
            <div className="w-12 sm:w-16 h-px bg-gray-300"></div>
            <div className="w-2 sm:w-3 h-2 sm:h-3 bg-amber-500 rounded-full"></div>
            <div className="w-12 sm:w-16 h-px bg-gray-300"></div>
          </div>
        </div>
      </div>

      {/* Our Journey */}
      <section id="story" className="py-16 sm:py-20 lg:py-24 bg-gray-900 text-white relative">
        {/* Top decorative element */}
        <div className="absolute top-0 left-0 right-0 h-6 sm:h-8 bg-gradient-to-b from-gray-800 to-transparent"></div>
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12">Our Journey</h2>
            <div className="text-base sm:text-lg leading-relaxed space-y-4 sm:space-y-6">
              <p>
                Bavliv Luxe Pvt. Ltd. is not just a fashion entity—it is the creative embodiment of two kindred spirits,
                <span className="text-amber-400"> Sreenath Mikhael</span> and{" "}
                <span className="text-amber-400">Hiba Bava</span>, who crossed paths during their formative years in
                fashion education.
              </p>
              <p>
                What began as a shared curiosity for aesthetics soon evolved into a profound camaraderie rooted in
                craftsmanship, design philosophy, and a mutual obsession for individuality in style.
              </p>
              <p className="text-amber-400 font-semibold">
                Bavliv is their brainchild—born out of passion, refined through vision, and built with precision.
              </p>
              <p>
                At Bavliv, we offer wardrobe consultation, fashion customization, and personal styling tailored
                meticulously to each client's lifestyle, physique, skin tone, and aspirations.
              </p>
              <p className="text-xl font-light italic">
                We exist at the intersection of luxury, identity, and expression—where silhouettes empower, fabrics
                speak, and the wearer always comes first.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Leadership */}
      <section id="founders" className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12 sm:mb-16">Company Leadership</h2>
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-1">
                <div className="w-full max-w-sm sm:max-w-md mx-auto mb-8 lg:mb-0">
                  <div className="relative">
                    {/* Luxury frame effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-transparent rounded-lg"></div>
                    <div className="absolute inset-0 border border-amber-500/20 rounded-lg"></div>
                    
                    <Image
                      src="/images/founders.jpg"
                      alt="Company Directors"
                      width={400}
                      height={400}
                      className="rounded-lg object-cover shadow-lg w-full h-auto relative z-10"
                    />
                    
                    {/* Elegant corner accent */}
                    <div className="absolute top-2 right-2 z-20">
                      <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-2">
                <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
                  <Card className="border shadow-lg">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Sreenath Vazhathottil Udayan</h3>
                      <p className="text-amber-600 mb-4 font-semibold">Director</p>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Experienced fashion professional specializing in bespoke tailoring, wardrobe consultation, and
                        luxury fashion design with expertise in personalized styling solutions.
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="border shadow-lg">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Menoth Bava Hiba Shafna</h3>
                      <p className="text-amber-600 mb-4 font-semibold">Director</p>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Fashion stylist and business strategist with expertise in personalized styling and luxury
                        fashion curation, focusing on client transformation and wardrobe optimization.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Legal Recognition */}
      <section id="legal" className="py-16 sm:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12 sm:mb-16">Legal Recognition & Registration</h2>
          <div className="max-w-4xl mx-auto">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-4 sm:p-6 lg:p-8">
                <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b pb-2">
                      <span className="font-semibold text-gray-700">Company Name</span>
                      <span className="text-gray-900">BAVLIV LUXE PRIVATE LIMITED</span>
                    </div>
                    <div className="flex justify-between items-center border-b pb-2">
                      <span className="font-semibold text-gray-700">GSTIN</span>
                      <Badge variant="secondary">32AANCB3472F1ZT</Badge>
                    </div>
                    <div className="flex justify-between items-center border-b pb-2">
                      <span className="font-semibold text-gray-700">Udyam Registration</span>
                      <Badge variant="secondary">UDYAM-KL-02-0122379</Badge>
                    </div>
                    <div className="flex justify-between items-center border-b pb-2">
                      <span className="font-semibold text-gray-700">Enterprise Type</span>
                      <span className="text-gray-900">Micro</span>
                    </div>
                    <div className="flex justify-between items-center border-b pb-2">
                      <span className="font-semibold text-gray-700">Major Activity</span>
                      <span className="text-gray-900">Manufacturing</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b pb-2">
                      <span className="font-semibold text-gray-700">Date of Incorporation</span>
                      <span className="text-gray-900">10/03/2025</span>
                    </div>
                    <div className="flex justify-between items-center border-b pb-2">
                      <span className="font-semibold text-gray-700">Commencement</span>
                      <span className="text-gray-900">10/03/2025</span>
                    </div>
                    <div className="flex justify-between items-center border-b pb-2">
                      <span className="font-semibold text-gray-700">MSME DIC</span>
                      <span className="text-gray-900">ERNAKULAM (KERALA)</span>
                    </div>
                    <div className="flex justify-between items-center border-b pb-2">
                      <span className="font-semibold text-gray-700">PAN</span>
                      <Badge variant="secondary">AANCB3472F</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12 sm:mb-16">What We Offer</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-amber-100 rounded-full flex items-center justify-center">
                  <Shirt className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Custom Wedding Tuxedos</h3>
                <p className="text-gray-600">Bespoke tuxedos tailored to perfection for your special day</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-amber-100 rounded-full flex items-center justify-center">
                  <Users className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Personal Wardrobe Consulting</h3>
                <p className="text-gray-600">Comprehensive styling based on lifestyle, physique, and skin tone</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-amber-100 rounded-full flex items-center justify-center">
                  <Scissors className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Made-to-measure Garments</h3>
                <p className="text-gray-600">Precision-crafted clothing that fits your unique measurements</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-amber-100 rounded-full flex items-center justify-center">
                  <Sparkles className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Seasonal Wardrobe Curation</h3>
                <p className="text-gray-600">Curated capsule collections for every season and occasion</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 sm:py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 sm:mb-16">Contact Us</h2>
          <div className="grid sm:grid-cols-2 gap-8 sm:gap-12 max-w-4xl mx-auto">
            <div>
              <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 text-amber-400 mr-3" />
                  <div>
                    <p className="font-semibold">Studio Address</p>
                    <p className="text-gray-300">Tower 2, Nanma One, Silversand Island</p>
                    <p className="text-gray-300">Vyttila, Kochi – 682019</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone className="h-5 w-5 text-amber-400 mr-3" />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-gray-300">+91 8129749065</p>
                    <p className="text-gray-300">+91 8075516338</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-amber-400 mr-3" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-gray-300">sreenathmikhael@gmail.com</p>
                    <p className="text-gray-300">info@bavlivluxe.com</p>
                    <p className="text-gray-300">bavlivluxe@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-6">Business Details</h3>
              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Account Name</span>
                      <span className="text-white">DANY WENS LLP</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Account Number</span>
                      <span className="text-white">50200110173500</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Bank</span>
                      <span className="text-white">HDFC Bank Ltd.</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Branch</span>
                      <span className="text-white">Thiruvillamala</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">IFSC Code</span>
                      <Badge variant="secondary">HDFC0001551</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 sm:py-8 bg-black text-white">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <p className="text-sm sm:text-base text-gray-400">© 2025 BAVLIV LUXE PRIVATE LIMITED. All rights reserved.</p>
          <p className="text-xs sm:text-sm text-gray-500 mt-2">"Where what you wear, becomes who you are."</p>
        </div>
      </footer>
    </div>
  )
}
