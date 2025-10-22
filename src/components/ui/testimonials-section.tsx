'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Star } from 'lucide-react'
import { testimonials } from '@/data/content'
import { containerStyles } from '@/lib/utils'
import { AnimatedSection, ScaleIn } from '@/components/ui/animated-section'

export function TestimonialsSection() {
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({})

  const handleImageError = (testimonialId: string) => {
    setImageErrors(prev => ({ ...prev, [testimonialId]: true }))
  }

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => {
      const isFilled = i < Math.floor(rating)
      const isHalfFilled = i === Math.floor(rating) && rating % 1 !== 0
      
      return (
        <Star 
          key={i} 
          className={`h-5 w-5 mr-1 ${
            isFilled 
              ? 'fill-yellow-400 text-yellow-400' 
              : isHalfFilled
              ? 'fill-yellow-200 text-yellow-400' 
              : 'fill-gray-200 text-gray-300'
          }`}
        />
      )
    })
  }

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Animated Dots Background */}
      <div className="animated-dots-bg opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/80 z-[2]" />
      
      <div className={`${containerStyles} relative z-10`}>
        {/* Header with slide-up animation */}
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-poppins text-foreground mb-4">
              What Clients Say
            </h2>
            <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
              {"Don't just take my word for it. Here's what clients have to say about working with me."}
            </p>
          </div>
        </AnimatedSection>
        
        {/* Testimonial cards with staggered scale-in animations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <ScaleIn key={testimonial.id} delay={index * 0.15}>
              <div className="bg-background border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                
                {/* Author Section - Top with bigger avatar */}
                <div className="flex items-center mb-6">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mr-4 overflow-hidden shadow-lg ${
                    index === 0 ? 'bg-gradient-to-br from-blue-500 to-blue-600' :
                    index === 1 ? 'bg-gradient-to-br from-green-500 to-green-600' :
                    'bg-gradient-to-br from-purple-500 to-purple-600'
                  }`}>
                    {testimonial.avatar && !imageErrors[testimonial.id] ? (
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        width={64}
                        height={64}
                        className="rounded-full object-cover w-full h-full"
                        onError={() => handleImageError(testimonial.id)}
                        priority
                      />
                    ) : (
                      <span className="text-white font-bold text-xl">
                        {testimonial.name.split(' ').map(n => n.charAt(0)).join('')}
                      </span>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground text-lg">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-foreground/60">
                      {testimonial.role}
                    </p>
                    <p className="text-xs text-foreground/50">
                      {testimonial.company}
                    </p>
                  </div>
                </div>

                {/* Rating with partial stars */}
                <div className="flex items-center mb-4">
                  {renderStars(testimonial.rating)}
                  <span className="ml-2 text-sm font-medium text-foreground/70">({testimonial.rating})</span>
                </div>
              
                {/* Content */}
                <blockquote className="text-foreground/80 leading-relaxed">
                  {`"${testimonial.content}"`}
                </blockquote>
                
              </div>
            </ScaleIn>
          ))}
        </div>
      </div>
    </section>
  )
}