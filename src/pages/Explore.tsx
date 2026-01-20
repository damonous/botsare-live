import { useState, useMemo } from 'react';
import { BotCard } from '@/components/BotCard';
import { SearchBar } from '@/components/SearchBar';
import { CategoryFilter } from '@/components/CategoryFilter';
import { useTiledesk } from '@/hooks/useTiledesk';
import { bots, Bot, getCategoryBots } from '@/data/botCatalog';
import { CategoryIcon } from '@/components/CategoryIcon';
import { MessageCircle } from 'lucide-react';

export function Explore() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const { switchBot, currentBotId } = useTiledesk();

  // Filter bots
  const filteredBots = useMemo(() => {
    return bots.filter((bot) => {
      const matchesSearch =
        searchQuery === '' ||
        bot.bot_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bot.bot_description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === null || bot.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  // Group by category
  const botsByCategory = useMemo(() => {
    const grouped: Record<string, Bot[]> = {};
    filteredBots.forEach((bot) => {
      if (!grouped[bot.category]) {
        grouped[bot.category] = [];
      }
      grouped[bot.category].push(bot);
    });
    return grouped;
  }, [filteredBots]);

  const handleTryDemo = (bot: Bot) => {
    switchBot(bot.department_id);
  };

  const currentBot = bots.find((b) => b.department_id === currentBotId);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Explore All Bots
          </h1>
          <p className="text-gray-600">
            Browse {bots.length} AI-powered chatbots across {Object.keys(botsByCategory).length} categories
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search bots by name or description..."
          />

          <div className="overflow-x-auto pb-2 -mx-4 px-4">
            <CategoryFilter
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              botCount={bots.length}
            />
          </div>
        </div>

        {/* Active Bot Banner */}
        {currentBot && (
          <div className="mb-8 p-4 bg-primary-50 border border-primary-200 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary-100 rounded-lg">
                  <MessageCircle className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="text-sm text-primary-600 font-medium">
                    Currently chatting with:
                  </p>
                  <p className="font-semibold text-gray-900">
                    {currentBot.bot_name}
                  </p>
                </div>
              </div>
              <button
                onClick={() => window.Tiledesk?.('open')}
                className="btn-primary"
              >
                Open Chat
              </button>
            </div>
          </div>
        )}

        {/* Bot Grid by Category */}
        {Object.keys(botsByCategory).length > 0 ? (
          Object.entries(botsByCategory)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([category, categoryBots]) => (
              <section key={category} className="mb-10">
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <CategoryIcon category={category} className="w-6 h-6 text-gray-600" />
                  {category}
                  <span className="text-sm font-normal text-gray-500">
                    ({categoryBots.length})
                  </span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {categoryBots.map((bot) => (
                    <BotCard
                      key={bot.bot_id}
                      bot={bot}
                      onTryDemo={handleTryDemo}
                    />
                  ))}
                </div>
              </section>
            ))
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg mb-4">
              No bots found matching your search.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory(null);
              }}
              className="text-primary-600 font-medium hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
