import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { BotCard } from '@/components/BotCard';
import { CategoryIcon } from '@/components/CategoryIcon';
import { CategoryCard } from '@/components/CategoryCard';
import { useTiledesk } from '@/hooks/useTiledesk';
import {
  getCategoryBySlug,
  getCategoryBots,
  getAllCategories,
  Bot,
} from '@/data/botCatalog';

export function Industry() {
  const { slug } = useParams<{ slug: string }>();
  const { switchBot } = useTiledesk();

  const category = getCategoryBySlug(slug || '');
  const categoryBots = category ? getCategoryBots(category.name) : [];
  const allCategories = getAllCategories();

  // Get related industries (excluding current)
  const relatedCategories = allCategories
    .filter((c) => c.slug !== slug)
    .slice(0, 4);

  if (!category) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Industry not found
          </h1>
          <Link to="/explore" className="text-primary-600 hover:underline">
            Browse all bots
          </Link>
        </div>
      </div>
    );
  }

  const handleTryDemo = (bot: Bot) => {
    switchBot(bot.department_id);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link
            to="/explore"
            className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to all bots
          </Link>

          <div className="flex items-start gap-4">
            <div className="p-4 bg-primary-100 rounded-xl">
              <CategoryIcon
                category={category.name}
                className="w-8 h-8 text-primary-600"
              />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {category.name}
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl">
                {category.description}
              </p>
              <p className="mt-2 text-sm text-gray-500">
                {categoryBots.length} bot{categoryBots.length !== 1 ? 's' : ''} available
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Benefits */}
            <section className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Why AI for {category.name}?
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {category.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Bots Grid */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Available Bots
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {categoryBots.map((bot) => (
                  <BotCard
                    key={bot.bot_id}
                    bot={bot}
                    onTryDemo={handleTryDemo}
                  />
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Related Industries
              </h3>
              <div className="space-y-3">
                {relatedCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/industry/${cat.slug}`}
                    className="block p-4 bg-white rounded-lg border border-gray-200 hover:border-primary-300 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <CategoryIcon
                        category={cat.name}
                        className="w-5 h-5 text-gray-600"
                      />
                      <span className="font-medium text-gray-900">
                        {cat.name}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>

              <Link
                to="/explore"
                className="block mt-4 text-center text-primary-600 font-medium hover:underline"
              >
                View all industries
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
