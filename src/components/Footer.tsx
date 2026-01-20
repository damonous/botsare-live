import { Link } from 'react-router-dom';
import { Bot, Github, Twitter, Linkedin } from 'lucide-react';

const footerLinks = {
  product: [
    { label: 'Explore Bots', href: '/explore' },
    { label: 'Industries', href: '/explore' },
    { label: 'Learn', href: '/learn' },
  ],
  industries: [
    { label: 'Customer Support', href: '/industry/customer-support' },
    { label: 'E-commerce', href: '/industry/ecommerce-retail' },
    { label: 'Healthcare', href: '/industry/healthcare' },
    { label: 'Banking', href: '/industry/banking-finance' },
  ],
  resources: [
    { label: 'Documentation', href: 'https://docs.tiledesk.com', external: true },
    { label: 'API Reference', href: 'https://developer.tiledesk.com', external: true },
    { label: 'Community', href: 'https://discord.gg/tiledesk', external: true },
  ],
};

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-primary-600 rounded-lg flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-white">
                BotsAre<span className="text-primary-400">.Live</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 mb-4">
              Experience the future of customer engagement with 104 AI-powered chatbots.
            </p>
            <div className="flex gap-4">
              <a href="https://twitter.com/taborgate" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com/in/russell-brooks" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://github.com/Taborgate" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold text-white mb-4">Product</h3>
            <ul className="space-y-2">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h3 className="font-semibold text-white mb-4">Industries</h3>
            <ul className="space-y-2">
              {footerLinks.industries.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-white mb-4">Resources</h3>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} BotsAre.Live. Powered by{' '}
            <a href="https://tiledesk.com" target="_blank" rel="noopener noreferrer" className="text-primary-400 hover:underline">
              Tiledesk
            </a>
          </p>
          <p className="text-sm text-gray-500">
            Built by{' '}
            <a href="https://devresq.io" target="_blank" rel="noopener noreferrer" className="text-primary-400 hover:underline">
              DevResQ
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
