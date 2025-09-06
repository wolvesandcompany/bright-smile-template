import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Award, 
  Users, 
  Heart, 
  Shield, 
  Clock, 
  Star,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Users, value: '500+', label: 'Happy Patients' },
    { icon: Award, value: '15+', label: 'Years Experience' },
    { icon: Heart, value: '100%', label: 'Patient Satisfaction' },
    { icon: Shield, value: '24/7', label: 'Emergency Care' }
  ];

  const values = [
    {
      icon: Heart,
      title: 'Patient-Centered Care',
      description: 'We prioritize your comfort and well-being in every treatment, ensuring a personalized experience tailored to your needs.'
    },
    {
      icon: Award,
      title: 'Excellence in Dentistry',
      description: 'Our team of certified professionals stays updated with the latest techniques and technologies in dental care.'
    },
    {
      icon: Shield,
      title: 'Safe & Sterile Environment',
      description: 'We maintain the highest standards of hygiene and safety, using state-of-the-art sterilization equipment.'
    },
    {
      icon: Clock,
      title: 'Convenient Scheduling',
      description: 'Flexible appointment times and emergency services to fit your busy lifestyle and urgent dental needs.'
    }
  ];

  const achievements = [
    'Certified by American Dental Association',
    'Advanced Technology & Equipment',
    'Multilingual Staff Support',
    'Insurance & Payment Plans Available',
    'Same-Day Emergency Appointments',
    'Comprehensive Dental Services'
  ];

  return (
    <section id="about" className="py-16 lg:py-24 bg-gradient-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="bg-gradient-to-r from-dental-teal to-dental-green text-white px-4 py-2 text-sm font-medium mb-4">
            About Our Practice
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Your Trusted Partner in{' '}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Dental Health
            </span>
          </h2>
          <p className="text-lg md:text-xl text-dental-gray max-w-3xl mx-auto leading-relaxed">
            For over 15 years, we've been committed to providing exceptional dental care 
            that combines advanced technology with compassionate service. Our mission is 
            to help you achieve and maintain optimal oral health.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center bg-white/80 backdrop-blur-sm border-0 shadow-card hover:shadow-hover transition-all duration-300">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gradient-to-r from-dental-blue to-dental-teal rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-dental-gray font-medium">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Column - Values */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-8">
              Our Core Values
            </h3>
            <div className="space-y-6">
              {values.map((value, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-to-r from-dental-teal to-dental-green rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <value.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">
                      {value.title}
                    </h4>
                    <p className="text-dental-gray leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Image & Achievements */}
          <div className="space-y-8">
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-card overflow-hidden">
              <div className="h-64 bg-gradient-hero flex items-center justify-center">
                <div className="text-center text-white">
                  <Award className="w-16 h-16 mx-auto mb-4" />
                  <h4 className="text-xl font-bold">Professional Excellence</h4>
                  <p className="text-sm opacity-90">Certified & Experienced Team</p>
                </div>
              </div>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-card">
              <CardContent className="p-6">
                <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                  <Star className="w-5 h-5 text-dental-warm mr-2" />
                  Why Choose Us
                </h4>
                <div className="space-y-3">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-dental-green mr-3 flex-shrink-0" />
                      <span className="text-dental-gray text-sm">{achievement}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <Card className="bg-gradient-primary text-white border-0 shadow-card">
          <CardContent className="p-8 lg:p-12 text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Experience the Difference?
            </h3>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              Join hundreds of satisfied patients who trust us with their dental care. 
              Schedule your consultation today and take the first step towards a healthier smile.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-dental-blue to-dental-teal hover:from-dental-blue-dark hover:to-dental-teal-dark hover:shadow-hover transition-all duration-300 font-semibold px-8 py-4 group text-white"
              >
                Schedule Consultation
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-2 border-white text-white hover:bg-dental-blue text-dental-blue transition-all duration-300 font-semibold px-8 py-4"
              >
                Learn More
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default About;
