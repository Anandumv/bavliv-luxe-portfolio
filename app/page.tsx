"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, MapPin, ExternalLink, Shirt, Users, Scissors, Sparkles, Menu, X, Instagram } from "lucide-react"
import { useState } from "react"

export default function BavlivLuxePortfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white pb-20 md:pb-0">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-xl sm:text-2xl font-bold text-gray-900">BAVLIV LUXE Pvt Ltd</div>
            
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
              <div className="relative w-full max-w-md mx-auto lg:mx-0 mb-6 lg:mb-8">
                <Image
                  src="/images/founders.jpg"
                  alt="SREENATH MIKHAEL & HIBA BAVA - Co-founders of BAVLIV LUXE PRIVATE LIMITED"
                  width={800}
                  height={600}
                  className="rounded-lg object-contain shadow-2xl w-full h-auto"
                  priority
                />
              </div>
            </div>

            {/* Right Side - Brand Identity */}
            <div className="text-center lg:text-left order-1 lg:order-2 bg-white p-4 sm:p-6 lg:p-8 rounded-lg">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 lg:mb-6 leading-tight">
                HSM ATELIER
                <span className="block text-sm sm:text-base font-light text-amber-600 mt-1">Premium Fashion Lounge</span>
              </h1>
              <div className="space-y-3 lg:space-y-4 mb-6 lg:mb-8">
                <h2 className="text-xl sm:text-2xl text-gray-900 font-sans">SREENATH MIKHAEL & HIBA BAVA</h2>
                <p className="text-base sm:text-lg text-amber-600 font-semibold font-sans">Co-Founders & Creative Directors</p>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  Premium Fashion Solutions & Bespoke Styling Services specializing in personalized wardrobe styling,
                  tailoring fashion to individuality with precision and professionalism.
                </p>
              </div>
              <Link href="#legal">
                <Button size="lg" className="bg-gray-900 hover:bg-gray-800 text-white px-6 sm:px-8 py-3 w-full sm:w-auto">
                  <ExternalLink className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                  View Company Information
                </Button>
              </Link>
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
                HSM ATELIER is not just a fashion entity—it is the creative embodiment of two kindred spirits,
                <span className="text-amber-400 font-sans"> SREENATH MIKHAEL</span> and{" "}
                <span className="text-amber-400 font-sans">HIBA BAVA</span>, who crossed paths during their formative years in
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
                  <Image
                    src="/images/founders.jpg"
                    alt="SREENATH MIKHAEL & HIBA BAVA - Company Directors"
                    width={800}
                    height={600}
                    className="rounded-lg object-contain shadow-lg w-full h-auto"
                  />
                </div>
              </div>
              <div className="lg:col-span-2">
                <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
                  <Card className="border shadow-lg">
                    <CardContent className="p-6">
                      <h3 className="text-xl text-gray-900 mb-2 font-sans">SREENATH MIKHAEL</h3>
                      <p className="text-amber-600 mb-4 font-semibold font-sans">Director</p>
                      <p className="text-gray-600 text-sm leading-relaxed font-sans">
                        Experienced fashion professional specializing in bespoke tailoring, wardrobe consultation, and
                        luxury fashion design with expertise in personalized styling solutions.
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="border shadow-lg">
                    <CardContent className="p-6">
                      <h3 className="text-xl text-gray-900 mb-2 font-sans">HIBA BAVA</h3>
                      <p className="text-amber-600 mb-4 font-semibold font-sans">Director</p>
                      <p className="text-gray-600 text-sm leading-relaxed font-sans">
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
                <h3 className="text-xl font-bold text-gray-900 mb-3">Custom Wedding Attire</h3>
                <p className="text-gray-600">Bespoke wedding attire's tailored to perfection for your special day</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-amber-100 rounded-full flex items-center justify-center">
                  <Users className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Personalised Wardrobe Consultation</h3>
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
                    <p className="text-gray-300">KC Abraham Master Rd, Panampilly Nagar</p>
                    <p className="text-gray-300">Ernakulam, Kochi, Kerala 682036</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone className="h-5 w-5 text-amber-400 mr-3" />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-gray-300">+91 88914 34411</p>
                    <p className="text-gray-300">+91 79-94311244</p>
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
                <div className="flex items-center">
                  <Instagram className="h-5 w-5 text-amber-400 mr-3" />
                  <div>
                    <p className="font-semibold">Instagram</p>
                    <Link href="https://www.instagram.com/hsmatelier?igsh=MWZiendxYnpqY3E2ZA==" target="_blank" className="text-gray-300 hover:text-amber-400 transition-colors">
                      @hsmatelier
                    </Link>
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone className="h-5 w-5 text-amber-400 mr-3" />
                  <div>
                    <p className="font-semibold">WhatsApp</p>
                    <Link href="https://wa.me/918891434411" target="_blank" className="text-gray-300 hover:text-amber-400 transition-colors">
                      +91 88914 34411
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-6">Enquiry & Booking</h3>
              <Card className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="text-center">
                      <p className="text-gray-300 mb-4">Ready to transform your style?</p>
                      <p className="text-sm text-gray-400 mb-6">Contact us for consultations, bookings, and pricing information</p>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-center">
                        <Link href="mailto:bavlivluxe@gmail.com">
                          <Button className="bg-amber-600 hover:bg-amber-700 text-white w-full">
                            <Mail className="h-4 w-4 mr-2" />
                            Send Enquiry
                          </Button>
                        </Link>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-500">Available for consultations by appointment</p>
                      </div>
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
      
      {/* Mobile Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden z-50">
        <div className="flex justify-around items-center py-3 px-4">
          {/* Phone */}
          <Link href="tel:+918891434411" className="flex flex-col items-center space-y-1">
            <Phone className="h-6 w-6 text-gray-700" />
            <span className="text-xs text-gray-600">Call</span>
          </Link>
          
          {/* WhatsApp */}
          <Link href="https://wa.me/918891434411" target="_blank" className="flex flex-col items-center space-y-1">
            <div className="h-6 w-6 bg-green-500 rounded-full flex items-center justify-center">
              <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
              </svg>
            </div>
            <span className="text-xs text-gray-600">WhatsApp</span>
          </Link>
          
          {/* Instagram */}
          <Link href="https://www.instagram.com/hsmatelier?igsh=MWZiendxYnpqY3E2ZA==" target="_blank" className="flex flex-col items-center space-y-1">
            <div className="h-6 w-6 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-lg flex items-center justify-center">
              <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </div>
            <span className="text-xs text-gray-600">Instagram</span>
          </Link>
          
          {/* Email */}
          <Link href="mailto:bavlivluxe@gmail.com" className="flex flex-col items-center space-y-1">
            <Mail className="h-6 w-6 text-gray-700" />
            <span className="text-xs text-gray-600">Email</span>
          </Link>
          
          {/* Location */}
          <Link href="https://maps.google.com/?q=KC+Abraham+Master+Rd,+Panampilly+Nagar,+Ernakulam,+Kochi,+Kerala+682036" target="_blank" className="flex flex-col items-center space-y-1">
            <MapPin className="h-6 w-6 text-gray-700" />
            <span className="text-xs text-gray-600">Location</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
