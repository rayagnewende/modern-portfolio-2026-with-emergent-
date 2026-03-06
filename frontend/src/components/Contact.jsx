import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Mail, Linkedin, Github, MapPin } from 'lucide-react';
import { personalInfo } from '../mock';
import { toast } from '../hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock form submission
    setTimeout(() => {
      console.log('Form submitted:', formData);
      toast({
        title: "Message envoyé !",
        description: "Je vous répondrai dans les plus brefs délais.",
      });
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-4">
              Me Contacter
            </h2>
            <div className="w-20 h-1 bg-[#3B82F6] mx-auto mb-6"></div>
            <p className="text-lg text-[#334155] max-w-2xl mx-auto">
              Un projet en tête ? N'hésitez pas à me contacter
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-8">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="p-6 border-[#E2E8F0]">
                <h3 className="text-xl font-bold text-[#0F172A] mb-6">
                  Informations de contact
                </h3>

                <div className="space-y-4">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="flex items-start gap-4 p-3 rounded-lg hover:bg-[#F8FAFC] transition-colors group"
                  >
                    <div className="w-10 h-10 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#3B82F6] transition-colors">
                      <Mail className="w-5 h-5 text-[#3B82F6] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#334155] mb-1">Email</p>
                      <p className="text-sm text-[#3B82F6]">{personalInfo.email}</p>
                    </div>
                  </a>

                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-3 rounded-lg hover:bg-[#F8FAFC] transition-colors group"
                  >
                    <div className="w-10 h-10 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#3B82F6] transition-colors">
                      <Linkedin className="w-5 h-5 text-[#3B82F6] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#334155] mb-1">LinkedIn</p>
                      <p className="text-sm text-[#3B82F6]">Voir le profil</p>
                    </div>
                  </a>

                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-3 rounded-lg hover:bg-[#F8FAFC] transition-colors group"
                  >
                    <div className="w-10 h-10 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#3B82F6] transition-colors">
                      <Github className="w-5 h-5 text-[#3B82F6] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#334155] mb-1">GitHub</p>
                      <p className="text-sm text-[#3B82F6]">Voir les projets</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 p-3">
                    <div className="w-10 h-10 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-[#3B82F6]" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#334155] mb-1">Localisation</p>
                      <p className="text-sm text-[#334155]">{personalInfo.location}</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <Card className="p-6 border-[#E2E8F0]">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="text-[#0F172A] mb-2">
                      Nom complet
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="border-[#E2E8F0] focus:border-[#3B82F6] focus:ring-[#3B82F6]"
                      placeholder="Votre nom"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-[#0F172A] mb-2">
                      Email
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="border-[#E2E8F0] focus:border-[#3B82F6] focus:ring-[#3B82F6]"
                      placeholder="votre.email@exemple.fr"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message" className="text-[#0F172A] mb-2">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="border-[#E2E8F0] focus:border-[#3B82F6] focus:ring-[#3B82F6] resize-none"
                      placeholder="Décrivez votre projet ou votre demande..."
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#3B82F6] hover:bg-[#2563EB] text-white py-6 text-base font-medium"
                  >
                    {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;