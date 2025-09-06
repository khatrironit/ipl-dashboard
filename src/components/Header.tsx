"use client";

import { useState } from "react";
import { Menu, X, RefreshCw } from "lucide-react";

interface HeaderProps {
  onRefresh: () => void;
  lastUpdated?: string;
}

export default function Header({ onRefresh, lastUpdated }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-ipl-blue">
                IPL T20 Dashboard
              </h1>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a
              href="#live"
              className="text-gray-700 hover:text-ipl-blue px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Live Match
            </a>
            <a
              href="#upcoming"
              className="text-gray-700 hover:text-ipl-blue px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Upcoming
            </a>
            <a
              href="#points"
              className="text-gray-700 hover:text-ipl-blue px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Points Table
            </a>
            <a
              href="#schedule"
              className="text-gray-700 hover:text-ipl-blue px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Schedule
            </a>
          </nav>

          {/* Refresh Button and Last Updated */}
          <div className="flex items-center space-x-4">
            <button
              onClick={onRefresh}
              className="flex items-center space-x-2 bg-ipl-blue text-white px-3 py-2 rounded-md hover:bg-blue-700 transition-colors text-sm"
            >
              <RefreshCw className="h-4 w-4" />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            {lastUpdated && (
              <div className="hidden lg:block text-xs text-gray-500">
                Last updated: {new Date(lastUpdated).toLocaleTimeString()}
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-ipl-blue hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-ipl-blue"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-gray-200">
              <a
                href="#live"
                className="text-gray-700 hover:text-ipl-blue block px-3 py-2 rounded-md text-base font-medium transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Live Match
              </a>
              <a
                href="#upcoming"
                className="text-gray-700 hover:text-ipl-blue block px-3 py-2 rounded-md text-base font-medium transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Upcoming
              </a>
              <a
                href="#points"
                className="text-gray-700 hover:text-ipl-blue block px-3 py-2 rounded-md text-base font-medium transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Points Table
              </a>
              <a
                href="#schedule"
                className="text-gray-700 hover:text-ipl-blue block px-3 py-2 rounded-md text-base font-medium transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Schedule
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
