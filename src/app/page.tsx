
"use client";

import Image from 'next/image';
import * as React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  ChevronRight,
  Palette,
  Sparkles,
  Users,
  Award,
  Calendar,
  Briefcase,
  Mail,
  Heart,
  Gem,
  CheckCircle,
  Menu,
  X,
  Phone,
  Bot,
  Globe,
  BrainCircuit,
  Smile,
  MapPin
} from 'lucide-react';
import ThreeScene from '@/components/ThreeScene';
import IconScene from '@/components/IconScene';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import { productRecommendation, ProductRecommendationInput, ProductRecommendationOutput } from '@/ai/flows/product-recommendation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Collections', href: '#collections' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Partners', href: '#partners' },
  { name: 'Events', href: '#events' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Careers', href: '#careers' },
  { name: 'Contact', href: '#contact' },
];

function Header() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <a href="#home" className="flex items-center gap-2">
          <Palette className="h-8 w-8 text-accent" />
          <span className="font-headline text-xl font-bold text-foreground">
            Shiseido
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Button
              key={link.name}
              variant="link"
              asChild
              className="text-foreground/80 hover:text-foreground hover:no-underline"
            >
              <a href={link.href}>{link.name}</a>
            </Button>
          ))}
        </nav>
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full bg-background">
              <div className="flex flex-col h-full">
                <div className="flex justify-between items-center p-4 border-b">
                   <a href="#home" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
                    <Palette className="h-8 w-8 text-accent" />
                    <span className="font-headline text-xl font-bold text-foreground">
                      Shiseido
                    </span>
                  </a>
                  <SheetClose asChild>
                    <Button variant="ghost" size="icon">
                      <X className="h-6 w-6" />
                    </Button>
                  </SheetClose>
                </div>
                <nav className="flex flex-col items-start gap-2 p-4">
                  {navLinks.map((link) => (
                    <Button
                      key={link.name}
                      variant="link"
                      asChild
                      className="text-foreground/80 hover:text-foreground text-lg w-full justify-start"
                      onClick={() => setIsOpen(false)}
                    >
                      <a href={link.href}>{link.name}</a>
                    </Button>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const [recommendation, setRecommendation] = React.useState<ProductRecommendationOutput | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setIsLoading(true);
      setError(null);
      setRecommendation(null);

      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        try {
          const result = await productRecommendation({ selfieDataUri: reader.result as string });
          setRecommendation(result);
        } catch (e) {
          setError('Could not get recommendation. Please try again.');
          toast({
            variant: "destructive",
            title: "Analysis Failed",
            description: "We couldn't get a recommendation for you. Please try again with a different image.",
          });
        } finally {
          setIsLoading(false);
        }
      };
      reader.onerror = () => {
        setError('Failed to read file.');
        setIsLoading(false);
        toast({
            variant: "destructive",
            title: "File Error",
            description: "There was an error reading your image file. Please try again.",
        });
      };
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow">
        <section
          id="home"
          className="relative w-full h-screen pt-20 flex items-center justify-center"
        >
          <ThreeScene />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent"></div>
          <div className="relative z-10 text-center text-foreground p-4">
            <h1 className="font-headline text-5xl md:text-7xl font-bold drop-shadow-md">
              Beauty Innovations
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl">
              For a Better World. Discover the art and science of beauty with
              Shiseido.
            </p>
            <Button size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground">
              Explore Now <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </section>

        <div className="container mx-auto px-4 md:px-6 space-y-24 md:space-y-32 my-24 md:my-32">
        <section id="about">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="relative w-full h-96 rounded-lg shadow-lg overflow-hidden">
                  <Image src="https://placehold.co/600x400.png" alt="Shiseido Heritage" layout="fill" objectFit="cover" data-ai-hint="heritage collage" />
                </div>
              </div>
              <div className="text-left">
                <h2 className="font-headline text-4xl font-bold">A Legacy of Beauty</h2>
                <p className="mt-4 text-lg">
                  Founded in 1872, Shiseido began as Japan's first Western-style pharmacy. Our name, derived from a classic Chinese text, means "praise the virtues of the earth which nurtures new life and brings forth new values." This ethos has guided us for over 150 years.
                </p>
                <p className="mt-4 text-lg">
                  We blend Eastern aesthetics with Western science, creating a unique approach to beauty that is both timeless and innovative. Our mission is to inspire a life of beauty and culture, contributing to a better world where everyone can feel happy and beautiful.
                </p>
                <div className="mt-8 flex gap-8">
                  <div>
                    <Sparkles className="h-8 w-8 text-accent" />
                    <h3 className="mt-2 font-headline text-xl font-bold">Our Mission</h3>
                    <p>To create beauty innovations for a better world.</p>
                  </div>
                  <div>
                    <Heart className="h-8 w-8 text-accent" />
                    <h3 className="mt-2 font-headline text-xl font-bold">Our Values</h3>
                    <p>Omotenashi (Japanese hospitality), quality, and innovation.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="services">
            <h2 className="text-center font-headline text-4xl font-bold">Bespoke Beauty Services</h2>
            <p className="mt-4 max-w-3xl mx-auto text-center text-lg">
              Experience the art of beauty, personalized for you. Our services blend cutting-edge technology with the timeless wisdom of skincare to create an unparalleled beauty journey.
            </p>
            <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="text-center">
                <CardHeader>
                  <Gem className="h-12 w-12 mx-auto text-accent" />
                  <CardTitle className="font-headline mt-4">Personalized Skincare Rituals</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Our beauty consultants provide in-depth skin analysis, identifying your unique needs and crafting a personalized skincare ritual to reveal your natural radiance.</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <Sparkles className="h-12 w-12 mx-auto text-accent" />
                  <CardTitle className="font-headline mt-4">Virtual Try-On</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Explore our full range of makeup from the comfort of your home. Our AR-powered tool allows you to try on shades and find your perfect match instantly.</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <Award className="h-12 w-12 mx-auto text-accent" />
                  <CardTitle className="font-headline mt-4">Exclusive Loyalty Program</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Become a Shiseido member to unlock exclusive rewards, early access to new collections, and personalized gifts that celebrate your beauty journey.</p>
                </CardContent>
              </Card>
            </div>
          </section>
          
          <section id="ai-tool">
            <h2 className="text-center font-headline text-4xl font-bold">AI Product Recommendations</h2>
            <p className="mt-4 max-w-3xl mx-auto text-center text-lg">
              Upload a selfie and let our advanced AI analyze your skin to provide personalized product recommendations from our extensive collections.
            </p>
            <div className="mt-12 max-w-2xl mx-auto">
              <Card>
                <CardContent className="p-6">
                  <div className="flex flex-col items-center justify-center space-y-4">
                    <Button onClick={handleButtonClick} disabled={isLoading} className="bg-accent hover:bg-accent/90 text-accent-foreground">
                      <Bot className="mr-2 h-5 w-5" />
                      {isLoading ? 'Analyzing...' : 'Upload Your Selfie'}
                    </Button>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      className="hidden"
                      accept="image/*"
                    />
                    {error && <p className="text-destructive">{error}</p>}
                    {recommendation && (
                      <div className="w-full text-left">
                        <h3 className="font-headline text-2xl font-bold mt-6">Your Results</h3>
                        <p className="mt-2"><strong>Skin Type:</strong> {recommendation.skinType}</p>
                        <h4 className="font-headline text-xl font-bold mt-4">Recommended Products:</h4>
                        <ul className="list-disc list-inside mt-2 space-y-1">
                          {recommendation.recommendations.map((item, index) => (
                            <li key={index}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          <section id="collections">
            <h2 className="text-center font-headline text-4xl font-bold">
              Explore Our Iconic Collections
            </h2>
             <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="overflow-hidden flex flex-col">
                <CardHeader className="p-0">
                  <Image
                    src="https://placehold.co/600x400.png"
                    data-ai-hint="skincare products"
                    alt="Skincare Collection"
                    width={600}
                    height={400}
                    className="object-cover w-full h-60"
                  />
                </CardHeader>
                <CardContent className="p-6 flex-grow">
                  <CardTitle className="font-headline">Ultimune</CardTitle>
                  <CardDescription className="mt-2">
                    Our #1 serum, Ultimune is a universal-use anti-aging serum that helps you achieve your healthiest, most vibrant skin.
                  </CardDescription>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button variant="outline" className="w-full">Discover Ultimune</Button>
                </CardFooter>
              </Card>
              <Card className="overflow-hidden flex flex-col">
                <CardHeader className="p-0">
                  <Image
                    src="https://placehold.co/600x400.png"
                    data-ai-hint="cosmetics makeup"
                    alt="Makeup Collection"
                    width={600}
                    height={400}
                    className="object-cover w-full h-60"
                  />
                </CardHeader>
                <CardContent className="p-6 flex-grow">
                  <CardTitle className="font-headline">Synchro Skin</CardTitle>
                  <CardDescription className="mt-2">
                    Intelligent, self-refreshing makeup that synchronizes with your skin for a flawless finish that lasts 24 hours.
                  </CardDescription>
                </CardContent>
                 <CardFooter className="p-6 pt-0">
                  <Button variant="outline" className="w-full">Find Your Finish</Button>
                </CardFooter>
              </Card>
              <Card className="overflow-hidden flex flex-col">
                <CardHeader className="p-0">
                  <Image
                    src="https://placehold.co/600x400.png"
                    data-ai-hint="sunscreen bottle"
                    alt="Suncare Collection"
                    width={600}
                    height={400}
                    className="object-cover w-full h-60"
                  />
                </CardHeader>
                <CardContent className="p-6 flex-grow">
                  <CardTitle className="font-headline">Anessa Suncare</CardTitle>
                  <CardDescription className="mt-2">
                    Our 'Sunscreen that gets stronger with sweat and water' is now equipped with technology that gets stronger with heat.
                  </CardDescription>
                </CardContent>
                 <CardFooter className="p-6 pt-0">
                  <Button variant="outline" className="w-full">Stay Protected</Button>
                </CardFooter>
              </Card>
            </div>
          </section>

          <section id="pricing">
            <h2 className="text-center font-headline text-4xl font-bold">Membership Tiers</h2>
             <div className="mt-12 grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                <Card className="flex flex-col">
                    <CardHeader className="text-center">
                        <CardTitle className="font-headline text-2xl">Bloom</CardTitle>
                        <CardDescription>Essential Beauty</CardDescription>
                        <p className="text-4xl font-bold mt-4">$29<span className="text-lg font-normal">/mo</span></p>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <ul className="space-y-3 text-left">
                            <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-accent flex-shrink-0"/>Quarterly curated beauty box</li>
                            <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-accent flex-shrink-0"/>Personalized AI skin analysis</li>
                            <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-accent flex-shrink-0"/>Exclusive access to member-only content</li>
                            <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-accent flex-shrink-0"/>Standard email and chat support</li>
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full" variant="outline">Choose Plan</Button>
                    </CardFooter>
                </Card>
                <Card className="flex flex-col border-accent border-2 relative">
                    <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-semibold">Most Popular</div>
                    <CardHeader className="text-center">
                        <CardTitle className="font-headline text-2xl">Radiance</CardTitle>
                        <CardDescription>Enhanced Experience</CardDescription>
                        <p className="text-4xl font-bold mt-4">$59<span className="text-lg font-normal">/mo</span></p>
                    </CardHeader>
                    <CardContent className="flex-grow">
                         <ul className="space-y-3 text-left">
                            <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-accent flex-shrink-0"/>Monthly deluxe beauty box</li>
                            <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-accent flex-shrink-0"/>Advanced AI analysis with trend tracking</li>
                            <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-accent flex-shrink-0"/>Priority access to new product launches</li>
                            <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-accent flex-shrink-0"/>Annual 1-on-1 virtual consultation</li>
                            <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-accent flex-shrink-0"/>Expedited shipping on all orders</li>
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Choose Plan</Button>
                    </CardFooter>
                </Card>
                <Card className="flex flex-col">
                     <CardHeader className="text-center">
                        <CardTitle className="font-headline text-2xl">Elegance</CardTitle>
                        <CardDescription>Ultimate Luxury</CardDescription>
                        <p className="text-4xl font-bold mt-4">$99<span className="text-lg font-normal">/mo</span></p>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <ul className="space-y-3 text-left">
                            <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-accent flex-shrink-0"/>Personalized monthly premium box</li>
                            <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-accent flex-shrink-0"/>Continuous AI skin health monitoring</li>
                            <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-accent flex-shrink-0"/>A dedicated Shiseido beauty consultant</li>
                            <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-accent flex-shrink-0"/>Invitations to exclusive VIP events</li>
                            <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-accent flex-shrink-0"/>Complimentary full-size birthday gift</li>
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full" variant="outline">Choose Plan</Button>
                    </CardFooter>
                </Card>
            </div>
          </section>

          <section id="testimonials">
            <h2 className="text-center font-headline text-4xl font-bold">What Our Customers Say</h2>
            <div className="mt-12 max-w-5xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <Card className="bg-transparent border-0 shadow-none">
                    <CardContent className="p-6 flex flex-col items-center text-center">
                        <Avatar className="w-20 h-20 mb-4">
                            <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="woman smiling" alt="@emilyr" />
                            <AvatarFallback>ER</AvatarFallback>
                        </Avatar>
                        <p className="italic text-lg">"Shiseido has completely transformed my skin. The Ultimune serum is my holy grail. I feel more confident than ever!"</p>
                        <p className="font-bold text-right mt-4 self-end">- Emily R., New York</p>
                    </CardContent>
                </Card>
                <Card className="bg-transparent border-0 shadow-none">
                    <CardContent className="p-6 flex flex-col items-center text-center">
                        <Avatar className="w-20 h-20 mb-4">
                            <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="woman portrait" alt="@jessicat" />
                            <AvatarFallback>JT</AvatarFallback>
                        </Avatar>
                        <p className="italic text-lg">"The AI recommendation tool was surprisingly accurate. It suggested products I wouldn't have picked myself, and they work perfectly."</p>
                        <p className="font-bold text-right mt-4 self-end">- Jessica T., London</p>
                    </CardContent>
                </Card>
                <Card className="bg-transparent border-0 shadow-none">
                    <CardContent className="p-6 flex flex-col items-center text-center">
                        <Avatar className="w-20 h-20 mb-4">
                            <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="woman face" alt="@sophial" />
                            <AvatarFallback>SL</AvatarFallback>
                        </Avatar>
                        <p className="italic text-lg">"I've been using Shiseido for years. The quality is unmatched. The Synchro Skin foundation is a game-changer."</p>
                        <p className="font-bold text-right mt-4 self-end">- Sophia L., Tokyo</p>
                    </CardContent>
                </Card>
            </div>
          </section>
          
          <section id="partners">
             <h2 className="text-center font-headline text-4xl font-bold">Our Brands & Partners</h2>
             <div className="mt-12 flex flex-wrap justify-center items-center gap-x-12 gap-y-8 text-foreground/60">
                <p className="font-headline text-2xl">NARS</p>
                <p className="font-headline text-2xl">Clé de Peau Beauté</p>
                <p className="font-headline text-2xl">ELIXIR</p>
                <p className="font-headline text-2xl">ANESSA</p>
                <p className="font-headline text-2xl">ISSEY MIYAKE</p>
             </div>
          </section>

          <section id="events">
            <h2 className="text-center font-headline text-4xl font-bold">Upcoming Events</h2>
            <p className="mt-4 max-w-3xl mx-auto text-center text-lg">
              Join us at our exclusive events to experience the world of Shiseido. From virtual summits to in-person masterclasses, there's always something new to discover.
            </p>
            <div className="mt-12 max-w-3xl mx-auto space-y-8">
              <Card className="flex flex-col md:flex-row items-stretch overflow-hidden">
                <div className="bg-primary/20 p-6 text-center w-full md:w-40 flex flex-col justify-center">
                  <p className="text-accent font-bold text-3xl">JUL</p>
                  <p className="font-headline text-5xl font-bold">25</p>
                </div>
                <div className="flex-grow flex flex-col">
                    <CardContent className="p-6 flex-grow">
                        <CardTitle className="font-headline">Virtual Beauty Summit 2024</CardTitle>
                        <CardDescription className="mt-2">Join us online for a day of innovation, tutorials, and guest speakers from the beauty industry.</CardDescription>
                    </CardContent>
                    <CardFooter className="px-6 pb-6">
                        <Button variant="outline">Learn More</Button>
                    </CardFooter>
                </div>
              </Card>
              <Card className="flex flex-col md:flex-row items-stretch overflow-hidden">
                <div className="bg-primary/20 p-6 text-center w-full md:w-40 flex flex-col justify-center">
                  <p className="text-accent font-bold text-3xl">AUG</p>
                  <p className="font-headline text-5xl font-bold">15</p>
                </div>
                <div className="flex-grow flex flex-col">
                    <CardContent className="p-6 flex-grow">
                        <CardTitle className="font-headline">Future Solution LX Launch Party</CardTitle>
                        <CardDescription className="mt-2">Be the first to experience our most luxurious collection yet. An exclusive evening of elegance and discovery.</CardDescription>
                    </CardContent>
                    <CardFooter className="px-6 pb-6">
                        <Button variant="outline">RSVP Now</Button>
                    </CardFooter>
                </div>
              </Card>
              <Card className="flex flex-col md:flex-row items-stretch overflow-hidden">
                <div className="bg-primary/20 p-6 text-center w-full md:w-40 flex flex-col justify-center">
                  <p className="text-accent font-bold text-3xl">SEP</p>
                  <p className="font-headline text-5xl font-bold">10</p>
                </div>
                <div className="flex-grow flex flex-col">
                    <CardContent className="p-6 flex-grow">
                        <CardTitle className="font-headline">Masterclass: The Art of J-Beauty</CardTitle>
                        <CardDescription className="mt-2">Learn the secrets of Japanese skincare from our top beauty consultants in this hands-on workshop.</CardDescription>
                    </CardContent>
                    <CardFooter className="px-6 pb-6">
                        <Button variant="outline">Reserve Your Spot</Button>
                    </CardFooter>
                </div>
              </Card>
            </div>
          </section>

          <section id="faq">
            <h2 className="text-center font-headline text-4xl font-bold">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 max-w-3xl mx-auto text-center text-lg">
              Have questions? We're here to help. Find answers to common queries about our products, services, and policies. If you can't find what you're looking for, feel free to contact us.
            </p>
            <div className="mt-12 max-w-3xl mx-auto">
              <Accordion type="single" collapsible>
                <AccordionItem value="item-1">
                  <AccordionTrigger className="font-headline text-lg">Are Shiseido products cruelty-free?</AccordionTrigger>
                  <AccordionContent>
                    Shiseido is committed to the abolition of animal testing in the cosmetics industry. We do not test our products or ingredients on animals, nor do we ask others to test on our behalf, except where required by law.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger className="font-headline text-lg">How does the AI Recommendation Tool work?</AccordionTrigger>
                  <AccordionContent>
                    Our AI tool uses advanced image analysis to assess your skin's condition from a selfie. It identifies your skin type, tone, and areas of concern to recommend the most suitable products from our collections. Your privacy is important to us; the image is used only for the analysis and is not stored.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger className="font-headline text-lg">What is your return policy?</AccordionTrigger>
                  <AccordionContent>
                    We want you to love your Shiseido products. If you are not completely satisfied with a purchase from our website, you may return it within 30 days of receipt. Please visit our Returns page for detailed instructions and to initiate a return.
                  </AccordionContent>
                </AccordionItem>
                 <AccordionItem value="item-4">
                  <AccordionTrigger className="font-headline text-lg">How can I track my order?</AccordionTrigger>
                  <AccordionContent>
                   Once your order has shipped, you will receive a confirmation email with a tracking number. You can use this number to track your package on the carrier's website. You can also view your order status by logging into your account on our website.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-5">
                  <AccordionTrigger className="font-headline text-lg">Where can I find the ingredients for a product?</AccordionTrigger>
                  <AccordionContent>
                    A full list of ingredients is available on each product's page on our website. We are committed to transparency and using high-quality, effective ingredients in all our formulations.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </section>

          <section id="careers">
            <div className="text-center">
              <h2 className="font-headline text-4xl font-bold">Join Our Team</h2>
              <p className="mt-4 max-w-3xl mx-auto text-lg">
                Be a part of a company that's shaping the future of beauty. We are looking for passionate, innovative individuals to join our global family, where heritage meets cutting-edge science.
              </p>
            </div>
            <div className="mt-12 grid md:grid-cols-3 gap-8">
              <Card className="text-center bg-transparent border-0 shadow-none">
                <CardHeader>
                  <BrainCircuit className="h-12 w-12 mx-auto text-accent" />
                  <CardTitle className="font-headline mt-4">Innovation & Heritage</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Contribute to a legacy of innovation that respects over 150 years of beauty expertise while pushing the boundaries of science.</p>
                </CardContent>
              </Card>
              <Card className="text-center bg-transparent border-0 shadow-none">
                <CardHeader>
                  <Globe className="h-12 w-12 mx-auto text-accent" />
                  <CardTitle className="font-headline mt-4">Global Impact</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Join a diverse, global team and make an impact on the world stage, with opportunities for growth and collaboration across brands and regions.</p>
                </CardContent>
              </Card>
              <Card className="text-center bg-transparent border-0 shadow-none">
                <CardHeader>
                  <Smile className="h-12 w-12 mx-auto text-accent" />
                  <CardTitle className="font-headline mt-4">Employee Well-being</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>We believe in nurturing our employees' potential. We offer a supportive environment that prioritizes personal growth and work-life balance.</p>
                </CardContent>
              </Card>
            </div>
            <div className="text-center mt-12">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  View Open Positions <Briefcase className="ml-2 h-5 w-5"/>
              </Button>
            </div>
          </section>

          <section id="contact">
            <h2 className="text-center font-headline text-4xl font-bold">Connect With Us</h2>
            <p className="mt-4 max-w-3xl mx-auto text-center text-lg">
                Your thoughts and experiences are important to us. Whether you have a question about our products, need assistance with an order, or simply want to share your beauty journey, we're here and ready to listen.
            </p>
             <div className="mt-12 max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
                <div className="space-y-6">
                    <h3 className="font-headline text-2xl font-bold">Get In Touch</h3>
                    <p>For any inquiries, you can reach our dedicated customer service team through the channels below. We strive to respond to all queries within 24 hours.</p>
                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <Mail className="h-6 w-6 text-accent"/>
                            <p>support@shiseido.com</p>
                        </div>
                         <div className="flex items-center gap-4">
                            <Phone className="h-6 w-6 text-accent"/>
                            <p>+1 (234) 567-890</p>
                        </div>
                         <div className="flex items-center gap-4">
                            <MapPin className="h-6 w-6 text-accent"/>
                            <p>123 Beauty Lane, Tokyo, Japan</p>
                        </div>
                    </div>
                </div>
                <form className="space-y-4">
                    <Input placeholder="Your Name" />
                    <Input type="email" placeholder="Your Email" />
                    <Textarea placeholder="Your Message" rows={5}/>
                    <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Send Message</Button>
                </form>
             </div>
          </section>
        </div>
      </main>

      <footer className="bg-primary/20">
        <div className="container mx-auto py-6 px-4 md:px-6 text-center text-foreground/70">
          <p>&copy; {new Date().getFullYear()} Shiseido Co., Ltd. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
