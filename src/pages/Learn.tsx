import { Link } from 'react-router-dom';
import {
  Brain,
  MessageSquare,
  Workflow,
  BarChart3,
  Shield,
  Zap,
  Globe,
  Clock,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';

export function Learn() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Learn About AI Chatbots
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Discover how conversational AI is transforming customer engagement
            and business automation across every industry.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* What is Conversational AI */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl border border-gray-200 p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <Brain className="w-8 h-8 text-primary-600" />
              <h2 className="text-2xl font-bold text-gray-900">
                What is Conversational AI?
              </h2>
            </div>

            <div className="prose prose-lg max-w-none text-gray-700">
              <p>
                Conversational AI combines natural language processing (NLP),
                machine learning, and dialog management to enable human-like
                interactions between computers and people.
              </p>
              <p>
                Unlike simple chatbots that follow rigid scripts, modern
                conversational AI can understand context, learn from interactions,
                and provide personalized responses. This technology powers
                everything from customer support to sales automation, healthcare
                triage to financial services.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="p-6 bg-gray-50 rounded-xl">
                <MessageSquare className="w-8 h-8 text-primary-600 mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">
                  Natural Language Understanding
                </h3>
                <p className="text-sm text-gray-600">
                  AI interprets human language with context, intent, and nuance.
                </p>
              </div>
              <div className="p-6 bg-gray-50 rounded-xl">
                <Workflow className="w-8 h-8 text-primary-600 mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">
                  Dialog Management
                </h3>
                <p className="text-sm text-gray-600">
                  Maintains conversation context across multiple turns.
                </p>
              </div>
              <div className="p-6 bg-gray-50 rounded-xl">
                <BarChart3 className="w-8 h-8 text-primary-600 mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">
                  Continuous Learning
                </h3>
                <p className="text-sm text-gray-600">
                  Improves over time based on interactions and feedback.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Key Benefits */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Key Benefits of AI Chatbots
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl border border-gray-200">
              <Clock className="w-10 h-10 text-primary-600 mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">
                24/7 Availability
              </h3>
              <p className="text-gray-600">
                Never miss a customer inquiry. AI bots work around the clock,
                handling questions at any hour without breaks or delays.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200">
              <Zap className="w-10 h-10 text-primary-600 mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">
                Instant Response
              </h3>
              <p className="text-gray-600">
                Reduce wait times from hours to seconds. Customers get immediate
                answers while complex issues are routed appropriately.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200">
              <Globe className="w-10 h-10 text-primary-600 mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">
                Unlimited Scale
              </h3>
              <p className="text-gray-600">
                Handle thousands of conversations simultaneously. Scale instantly
                during peak periods without additional staffing.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200">
              <Shield className="w-10 h-10 text-primary-600 mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">
                Consistent Quality
              </h3>
              <p className="text-gray-600">
                Deliver the same high-quality experience every time. No bad days,
                no inconsistent answers, no training gaps.
              </p>
            </div>
          </div>
        </section>

        {/* How Tiledesk Works */}
        <section className="mb-16">
          <div className="bg-primary-600 rounded-2xl p-8 md:p-12 text-white">
            <h2 className="text-2xl font-bold mb-8 text-center">
              How Tiledesk Works
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold">1</span>
                </div>
                <h3 className="font-semibold mb-2">Design</h3>
                <p className="text-primary-100 text-sm">
                  Build conversation flows with a visual drag-and-drop editor.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold">2</span>
                </div>
                <h3 className="font-semibold mb-2">Train</h3>
                <p className="text-primary-100 text-sm">
                  Add knowledge bases and connect AI models for intelligent responses.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold">3</span>
                </div>
                <h3 className="font-semibold mb-2">Deploy</h3>
                <p className="text-primary-100 text-sm">
                  Launch on web, WhatsApp, Messenger, Telegram, and more.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold">4</span>
                </div>
                <h3 className="font-semibold mb-2">Analyze</h3>
                <p className="text-primary-100 text-sm">
                  Monitor performance, gather insights, and continuously improve.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            What Can AI Chatbots Do?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-4">
                Customer Support
              </h3>
              <ul className="space-y-2">
                {[
                  'Answer FAQs instantly',
                  'Route complex issues to agents',
                  'Provide 24/7 availability',
                  'Handle multiple languages',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-4">
                Sales & Lead Generation
              </h3>
              <ul className="space-y-2">
                {[
                  'Qualify leads automatically',
                  'Schedule meetings',
                  'Answer product questions',
                  'Send personalized offers',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-4">
                Operations & Automation
              </h3>
              <ul className="space-y-2">
                {[
                  'Process orders and returns',
                  'Track shipments',
                  'Handle appointment booking',
                  'Collect feedback and surveys',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-4">
                Internal Tools
              </h3>
              <ul className="space-y-2">
                {[
                  'HR onboarding assistance',
                  'IT helpdesk triage',
                  'Knowledge base access',
                  'Workflow automation',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section>
          <div className="bg-gray-900 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="text-2xl font-bold mb-4">
              Ready to See AI in Action?
            </h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Explore our library of 104 ready-to-use bot demos across 17
              industries. No signup required.
            </p>
            <Link
              to="/explore"
              className="inline-flex items-center px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold text-lg hover:bg-primary-700 transition-colors"
            >
              Explore All Bots
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
