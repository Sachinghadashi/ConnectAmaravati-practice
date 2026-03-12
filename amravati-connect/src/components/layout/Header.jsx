import React from 'react';
import { useTranslation } from 'react-i18next';
import { Bars3Icon, BellIcon } from '@heroicons/react/24/outline';
import LanguageSwitcher from '../common/LanguageSwitcher';

const Header = ({ setSidebarOpen }) => {
  const { t } = useTranslation();

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button
            type="button"
            className="text-gray-500 hover:text-gray-600 lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setSidebarOpen(true)}
          >
            <Bars3Icon className="h-6 w-6" />
          </button>

          <div className="flex-1 px-4">
            <h1 className="text-xl font-semibold text-gray-900">
              {t('dashboard.collectorOffice')}
            </h1>
            <p className="text-sm text-gray-500 hidden sm:block">
              {t('app.tagline')}
            </p>
          </div>

          <div className="flex items-center space-x-4">
            {/* Language Switcher */}
            <LanguageSwitcher />

            {/* Notification Bell */}
            <button className="relative p-2 text-gray-500 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              <BellIcon className="h-6 w-6" />
              <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
            </button>

            {/* User Profile */}
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <div className="h-9 w-9 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white font-semibold shadow-md">
                  CO
                </div>
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium text-gray-700">{t('dashboard.collectorOffice')}</p>
                <p className="text-xs text-gray-500">Amravati</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;