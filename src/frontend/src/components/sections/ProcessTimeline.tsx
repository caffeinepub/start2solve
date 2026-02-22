import { Search, Code, Rocket, Headphones } from 'lucide-react';

const processSteps = [
  {
    icon: Search,
    title: 'Discover',
    description: 'We analyze your needs, goals, and challenges to create a tailored strategy.',
  },
  {
    icon: Code,
    title: 'Build',
    description: 'Our expert team develops your solution using cutting-edge technologies.',
  },
  {
    icon: Rocket,
    title: 'Launch',
    description: 'We deploy your solution with comprehensive testing and optimization.',
  },
  {
    icon: Headphones,
    title: 'Support',
    description: 'Ongoing maintenance, updates, and support to ensure continued success.',
  },
];

export default function ProcessTimeline() {
  return (
    <section className="py-20 bg-accent/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">How We Work</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our proven process ensures seamless delivery from concept to deployment.
          </p>
        </div>

        {/* Desktop Timeline */}
        <div className="hidden md:grid md:grid-cols-4 gap-8 relative">
          {/* Connection Line */}
          <div className="absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600" />

          {processSteps.map((step, index) => (
            <div key={index} className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="relative z-10 w-32 h-32 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30">
                  <step.icon className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Timeline */}
        <div className="md:hidden space-y-8">
          {processSteps.map((step, index) => (
            <div key={index} className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                <step.icon className="h-8 w-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
