import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle, CheckCircle, Zap } from 'lucide-react';
import { BotCard } from '@/components/BotCard';
import { CategoryIcon } from '@/components/CategoryIcon';
import { useTiledesk } from '@/hooks/useTiledesk';
import {
  getBotBySlug,
  getCategoryBots,
  getCategoryBySlug,
  categories,
  Bot,
} from '@/data/botCatalog';

export function BotDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { switchBot } = useTiledesk();

  const bot = getBotBySlug(slug || '');

  if (!bot) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Bot not found
          </h1>
          <Link to="/explore" className="text-primary-600 hover:underline">
            Browse all bots
          </Link>
        </div>
      </div>
    );
  }

  const category = categories[bot.category];
  const relatedBots = getCategoryBots(bot.category)
    .filter((b) => b.bot_id !== bot.bot_id)
    .slice(0, 3);

  const handleTryDemo = (targetBot: Bot = bot) => {
    switchBot(targetBot.department_id);
  };

  // Generate capabilities based on bot description
  const capabilities = [
    'Natural language understanding',
    'Context-aware responses',
    'Seamless handoff to human agents',
    'Multi-turn conversation support',
    'Integration-ready workflows',
    'Real-time response generation',
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link
            to="/explore"
            className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to all bots
          </Link>

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="p-4 bg-primary-100 rounded-xl">
                <CategoryIcon
                  category={bot.category}
                  className="w-8 h-8 text-primary-600"
                />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {bot.bot_name}
                </h1>
                <Link
                  to={`/industry/${category?.slug}`}
                  className="inline-flex items-center gap-1 text-primary-600 hover:underline"
                >
                  <CategoryIcon category={bot.category} className="w-4 h-4" />
                  {bot.category}
                </Link>
              </div>
            </div>

            <button
              onClick={() => handleTryDemo()}
              className="btn-primary flex items-center gap-2 text-lg px-6 py-3"
            >
              <MessageCircle className="w-5 h-5" />
              Start Demo
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <section className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                About This Bot
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {bot.bot_description || `The ${bot.bot_name} is an AI-powered assistant designed to handle ${bot.category.toLowerCase()} workflows efficiently. It provides instant, accurate responses while maintaining context throughout the conversation.`}
              </p>
            </section>

            {/* Capabilities */}
            <section className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Key Capabilities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {capabilities.map((capability, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-gray-700">{capability}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* How to Use */}
            <section className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                How to Use This Bot
              </h2>
              <ol className="space-y-4">
                <li className="flex gap-4">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-100 text-primary-600 font-semibold shrink-0">
                    1
                  </span>
                  <div>
                    <p className="font-medium text-gray-900">
                      Click "Start Demo"
                    </p>
                    <p className="text-gray-600 text-sm">
                      The chat widget will open in the bottom-right corner.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-100 text-primary-600 font-semibold shrink-0">
                    2
                  </span>
                  <div>
                    <p className="font-medium text-gray-900">
                      Start a conversation
                    </p>
                    <p className="text-gray-600 text-sm">
                      Type a message or use the suggested prompts to begin.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-100 text-primary-600 font-semibold shrink-0">
                    3
                  </span>
                  <div>
                    <p className="font-medium text-gray-900">
                      Explore the workflow
                    </p>
                    <p className="text-gray-600 text-sm">
                      Follow the conversation flow to see how the bot handles different scenarios.
                    </p>
                  </div>
                </li>
              </ol>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Quick Actions */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-900 mb-4">
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  <button
                    onClick={() => handleTryDemo()}
                    className="w-full btn-primary flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Start Demo
                  </button>
                  <Link
                    to={`/industry/${category?.slug}`}
                    className="w-full btn-secondary flex items-center justify-center gap-2"
                  >
                    View {bot.category}
                  </Link>
                </div>
              </div>

              {/* Related Bots */}
              {relatedBots.length > 0 && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">
                    Related Bots
                  </h3>
                  <div className="space-y-3">
                    {relatedBots.map((relatedBot) => (
                      <BotCard
                        key={relatedBot.bot_id}
                        bot={relatedBot}
                        onTryDemo={handleTryDemo}
                        compact
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
