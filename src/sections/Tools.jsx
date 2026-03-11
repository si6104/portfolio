import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, QrCode } from 'lucide-react';
import EmailSignatureGenerator from '../components/EmailSignatureGenerator';
import QRCodeGenerator from '../components/QRCodeGenerator';
import SectionWrapper from '../components/SectionWrapper';

const TOOLS = [
  {
    id: 'email-signature',
    name: 'Email Signature',
    icon: Mail,
    description: 'Generate professional email signatures',
  },
  {
    id: 'qr-code',
    name: 'QR Code Generator',
    icon: QrCode,
    description: 'Create QR codes for networking',
  },
];

function Tools() {
  const [activeTool, setActiveTool] = useState('email-signature');

  return (
    <SectionWrapper id="tools" className="bg-gray-50 dark:bg-gray-900">
      <div>
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Developer Tools
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Useful tools for professional networking and personal branding
          </p>
        </div>

        {/* Tool Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-white dark:bg-gray-800 rounded-xl p-1.5 shadow-lg border border-gray-200 dark:border-gray-700">
            {TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <button
                  key={tool.id}
                  onClick={() => setActiveTool(tool.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all ${
                    activeTool === tool.id
                      ? 'bg-primary-500 text-white shadow-md'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <Icon size={18} />
                  <span className="hidden sm:inline">{tool.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Tool */}
        <motion.div
          key={activeTool}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTool === 'email-signature' && <EmailSignatureGenerator />}
          {activeTool === 'qr-code' && <QRCodeGenerator />}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

export default Tools;
