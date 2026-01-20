import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Globe, Clock, Shield } from 'lucide-react';
import { CategoryCard } from '@/components/CategoryCard';
import { BotCard } from '@/components/BotCard';
import { StatCounter } from '@/components/StatCounter';
import { useTiledesk } from '@/hooks/useTiledesk';
import { bots, getAllCategories, Bot } from '@/data/botCatalog';

// Featured bots for the homepage
const featuredBotSlugs = [
  'tier-1-support-deflection',
  'ecommerce-order-status-tracking',
  'banking-lost-stolen-card',
  'healthcare-appointment-scheduling',
  'sales-assistant-router',
  'bug-report-builder',
];

export function Home() {
  const { switchBot } = useTiledesk();
  const categories = getAllCategories();

  const featuredBots = bots.filter((b) =>
    featuredBotSlugs.includes(b.bot_slug)
  );

  const handleTryDemo = (bot: Bot) => {
    switchBot(bot.department_id);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Experience the Future of Customer Engagement
            </h1>
            <p className="text-xl md:text-2xl text-primary-100 mb-8">
              Explore 104 AI-powered chatbots designed for real business scenarios.
              Try live demos across 17 industries.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/explore"
                className="inline-flex items-center px-6 py-3 bg-white text-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
              >
                Explore All Bots
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                to="/learn"
                className="inline-flex items-center px-6 py-3 border-2 border-white/30 text-white rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-8">
            <StatCounter end={104} label="AI Chatbots" />
            <StatCounter end={17} label="Industries" />
            <StatCounter end={24} suffix="/7" label="Availability" />
          </div>
        </div>
      </section>

      {/* Featured Bots */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Featured Bot Demos
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Start with these popular bots to see what AI-powered conversations can do.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredBots.map((bot) => (
              <BotCard key={bot.bot_id} bot={bot} onTryDemo={handleTryDemo} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/explore"
              className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700"
            >
              View all 104 bots
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience real AI chatbots in three simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Browse Bots
              </h3>
              <p className="text-gray-600">
                Explore 104 bots across 17 industries. Filter by category or search by name.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Click "Try Demo"
              </h3>
              <p className="text-gray-600">
                Launch the chat widget and start a conversation with any bot instantly.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Experience AI
              </h3>
              <p className="text-gray-600">
                Interact with real AI-powered workflows, integrations, and automations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why AI Chatbots?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl border border-gray-200">
              <Clock className="w-10 h-10 text-primary-600 mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">24/7 Availability</h3>
              <p className="text-sm text-gray-600">
                Never miss a customer inquiry. AI bots work around the clock.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200">
              <Zap className="w-10 h-10 text-primary-600 mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Instant Response</h3>
              <p className="text-sm text-gray-600">
                Reduce wait times from hours to seconds with instant AI responses.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200">
              <Globe className="w-10 h-10 text-primary-600 mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Unlimited Scale</h3>
              <p className="text-sm text-gray-600">
                Handle thousands of conversations simultaneously without limits.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200">
              <Shield className="w-10 h-10 text-primary-600 mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Consistent Quality</h3>
              <p className="text-sm text-gray-600">
                Deliver the same high-quality experience every single time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Explore by Industry
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Find AI chatbots tailored for your specific industry needs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {categories.slice(0, 8).map((category) => (
              <CategoryCard key={category.slug} category={category} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/explore"
              className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700"
            >
              View all industries
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to See AI in Action?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Try any of our 104 bot demos instantly. No signup required.
          </p>
          <Link
            to="/explore"
            className="inline-flex items-center px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold text-lg hover:bg-primary-50 transition-colors"
          >
            Start Exploring
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
