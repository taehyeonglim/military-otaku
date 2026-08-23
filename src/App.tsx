import React, { useState, useEffect } from 'react';
import { Navbar, ActiveTab } from './components/Navbar';
import { TimelineView } from './components/timeline/TimelineView';
import { WarRoomView } from './components/warroom/WarRoomView';
import { CatalogView } from './components/catalog/CatalogView';
import { WeaponComparisonView } from './components/compare/WeaponComparisonView';
import { WeaponDetailModal } from './components/catalog/WeaponDetailModal';
import { BattleDetailModal } from './components/timeline/BattleDetailModal';
import { FloatingCompareBar } from './components/compare/FloatingCompareBar';
import { ImageLightboxModal } from './components/common/ImageLightboxModal';
import { CommandPaletteModal } from './components/common/CommandPaletteModal';
import { GeminiStatuslineBar } from './components/common/GeminiStatuslineBar';
import { Weapon, Battle, TheaterId } from './types/military';
import { Shield, Sparkles } from 'lucide-react';
import { soundEngine } from './utils/sound';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('timeline');
  const [selectedTheater, setSelectedTheater] = useState<TheaterId>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [comparedWeapons, setComparedWeapons] = useState<Weapon[]>([]);

  // Cross-modal navigation states
  const [selectedWeaponForModal, setSelectedWeaponForModal] = useState<Weapon | null>(null);
  const [selectedBattleForModal, setSelectedBattleForModal] = useState<Battle | null>(null);
  const [lightboxWeapon, setLightboxWeapon] = useState<Weapon | null>(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  // Global Keyboard Shortcut (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleCompare = (weapon: Weapon) => {
    if (comparedWeapons.some((w) => w.id === weapon.id)) {
      setComparedWeapons(comparedWeapons.filter((w) => w.id !== weapon.id));
    } else {
      if (comparedWeapons.length >= 3) {
        alert('1:1 비교 분석은 최대 3종까지 동시에 선택할 수 있습니다.');
        return;
      }
      setComparedWeapons([...comparedWeapons, weapon]);
    }
  };

  const addCompare = (weapon: Weapon) => {
    if (comparedWeapons.length >= 3) {
      alert('1:1 비교 분석은 최대 3종까지 동시에 선택할 수 있습니다.');
      return;
    }
    if (!comparedWeapons.some((w) => w.id === weapon.id)) {
      setComparedWeapons([...comparedWeapons, weapon]);
    }
  };

  const removeCompare = (weapon: Weapon) => {
    setComparedWeapons(comparedWeapons.filter((w) => w.id !== weapon.id));
  };

  const clearAllCompare = () => {
    setComparedWeapons([]);
  };

  return (
    <div className="min-h-screen bg-[#0b0f14] text-slate-200 flex flex-col selection:bg-amber-500/30 selection:text-amber-200">
      {/* Top Sticky Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        compareCount={comparedWeapons.length}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'timeline' && (
          <TimelineView
            selectedTheater={selectedTheater}
            setSelectedTheater={setSelectedTheater}
            searchQuery={searchQuery}
            onSelectWeapon={(w) => setSelectedWeaponForModal(w)}
          />
        )}

        {activeTab === 'warroom' && (
          <WarRoomView
            onSelectBattle={(b) => setSelectedBattleForModal(b)}
            onSelectWeapon={(w) => setSelectedWeaponForModal(w)}
          />
        )}

        {activeTab === 'catalog' && (
          <CatalogView
            searchQuery={searchQuery}
            comparedWeapons={comparedWeapons}
            onToggleCompare={toggleCompare}
            onSelectBattle={(b) => setSelectedBattleForModal(b)}
            onZoomImage={(w) => setLightboxWeapon(w)}
          />
        )}

        {activeTab === 'compare' && (
          <WeaponComparisonView
            comparedWeapons={comparedWeapons}
            onRemoveWeapon={removeCompare}
            onAddWeapon={addCompare}
            onSelectWeapon={(w) => setSelectedWeaponForModal(w)}
            onZoomImage={(w) => setLightboxWeapon(w)}
          />
        )}
      </main>

      {/* Floating Compare Bar when active in other tabs */}
      {activeTab !== 'compare' && (
        <FloatingCompareBar
          comparedWeapons={comparedWeapons}
          onRemoveWeapon={removeCompare}
          onOpenCompareTab={() => {
            setActiveTab('compare');
            soundEngine.playClick();
          }}
          onClearAll={clearAllCompare}
        />
      )}

      {/* Global Modals for Cross-Navigation */}
      <WeaponDetailModal
        weapon={selectedWeaponForModal}
        onClose={() => setSelectedWeaponForModal(null)}
        onSelectBattle={(battle) => {
          setSelectedWeaponForModal(null);
          setSelectedBattleForModal(battle);
        }}
        onZoomImage={(w) => setLightboxWeapon(w)}
      />

      <BattleDetailModal
        battle={selectedBattleForModal}
        onClose={() => setSelectedBattleForModal(null)}
        onSelectWeapon={(weapon) => {
          setSelectedBattleForModal(null);
          setSelectedWeaponForModal(weapon);
        }}
      />

      {/* Fullscreen Image Lightbox Modal */}
      <ImageLightboxModal
        weapon={lightboxWeapon}
        onClose={() => setLightboxWeapon(null)}
      />

      {/* Quick Command Palette Spotlight Modal */}
      <CommandPaletteModal
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectWeapon={(w) => setSelectedWeaponForModal(w)}
        onSelectBattle={(b) => setSelectedBattleForModal(b)}
      />

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950/90 py-8 mt-16 text-xs text-slate-500 font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-amber-500" />
            <span>WWII Military Historical Archive • 1939-1945 Interactive Chronology</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="flex items-center gap-1 text-slate-400">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Powered by Google Gemini GenAI & Historical Archives
            </span>
            <span>•</span>
            <button
              onClick={() => setIsCommandPaletteOpen(true)}
              className="text-amber-400/80 hover:text-amber-300 underline"
            >
              빠른 검색 (⌘K)
            </button>
            <span>•</span>
            <span>GitHub Pages 정적 호스팅</span>
          </div>
        </div>
      </footer>

      {/* Sticky Bottom Gemini Statusline Quota Bar */}
      <GeminiStatuslineBar />
    </div>
  );
};

export default App;
