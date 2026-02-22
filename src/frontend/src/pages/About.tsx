import MetaTags from '@/components/layout/MetaTags';
import { Target, Eye, TrendingUp, Users } from 'lucide-react';

export default function About() {
  return (
    <>
      <MetaTags
        title="About Us"
        description="Learn about Start2Solve - AI-first technology company with a mission to transform businesses through innovative solutions. Meet our team and discover our vision."
      />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-background via-background to-accent/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              About <span className="text-primary">Start2Solve</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We're on a mission to empower businesses worldwide with cutting-edge AI and technology solutions that
              drive real results.
            </p>
          </div>
        </div>
      </section>

      {/* Company Background */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-center">Our Story</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="mb-6 leading-relaxed">
                Start2Solve was founded with a simple yet powerful vision: to make advanced technology accessible to
                businesses of all sizes. We recognized that while AI and cutting-edge software solutions were
                transforming industries, many companies struggled to leverage these technologies effectively.
              </p>
              <p className="mb-6 leading-relaxed">
                Today, we're a team of 50+ passionate technologists, designers, and strategists who have delivered over
                500 successful projects across 25+ countries. Our expertise spans website development, mobile
                applications, AI tool creation, and custom software solutions.
              </p>
              <p className="leading-relaxed">
                What sets us apart is our founder-led approach. Every project receives direct attention from our
                leadership team, ensuring that your vision is not just understood but exceeded. We're not just service
                providers—we're your strategic partners in digital transformation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-accent/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="bg-card border border-border rounded-2xl p-8">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <Eye className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the world's most trusted AI-first technology partner, empowering businesses to achieve
                unprecedented growth through innovative solutions that combine cutting-edge technology with strategic
                business intelligence.
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <Target className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To deliver exceptional technology solutions that solve real business challenges, drive measurable
                results, and create lasting value for our clients. We're committed to excellence, innovation, and
                building long-term partnerships based on trust and mutual success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Note */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-primary/20 rounded-2xl p-8 lg:p-12">
              <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                <img
                  src="/assets/generated/founder-photo-placeholder.dim_400x400.png"
                  alt="Founder"
                  className="w-32 h-32 rounded-2xl object-cover shadow-lg"
                />
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">A Message from Our Founder</h3>
                  <p className="text-sm text-primary mb-4">CEO & Founder, Start2Solve</p>
                  <div className="text-muted-foreground leading-relaxed space-y-4">
                    <p>
                      "When I started Start2Solve, I had a clear vision: to create a technology company that truly
                      understands business. Too often, I saw brilliant technical solutions that failed because they
                      didn't align with real business needs."
                    </p>
                    <p>
                      "That's why we take a different approach. We don't just build software—we build solutions that
                      drive growth, increase efficiency, and create competitive advantages. Every line of code we write
                      is guided by one question: How does this help our client succeed?"
                    </p>
                    <p>
                      "I'm personally involved in every project we undertake. Your success is our success, and I'm
                      committed to ensuring that Start2Solve delivers not just what you ask for, but what you need to
                      thrive in the digital age."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Long-term Goals */}
      <section className="py-20 bg-accent/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Our Long-Term Goals</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  icon: TrendingUp,
                  title: 'Global Expansion',
                  description:
                    'Expand our presence to 50+ countries by 2028, bringing world-class technology solutions to businesses worldwide.',
                },
                {
                  icon: Users,
                  title: 'Team Growth',
                  description:
                    'Build a diverse team of 200+ experts across AI, development, design, and strategy to serve our growing client base.',
                },
                {
                  icon: Target,
                  title: 'Product Innovation',
                  description:
                    'Launch 10+ AI-powered products that revolutionize how businesses operate, create, and compete in their markets.',
                },
                {
                  icon: Eye,
                  title: 'Industry Leadership',
                  description:
                    'Become the go-to technology partner for businesses seeking AI-first solutions and digital transformation.',
                },
              ].map((goal, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <goal.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{goal.title}</h3>
                    <p className="text-muted-foreground text-sm">{goal.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-12">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Excellence',
                  description: 'We never settle for good enough. Every project is an opportunity to exceed expectations.',
                },
                {
                  title: 'Innovation',
                  description: 'We embrace new technologies and approaches to solve problems in better ways.',
                },
                {
                  title: 'Integrity',
                  description: 'We build trust through transparency, honesty, and delivering on our promises.',
                },
              ].map((value, index) => (
                <div key={index} className="bg-card border border-border rounded-2xl p-6">
                  <h3 className="text-xl font-bold mb-3 text-primary">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
