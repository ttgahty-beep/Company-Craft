'use client';

import React, { useState, useEffect } from 'react';
import { CompanyState } from '@/types/game';
import { Save, Download, Upload, Trash2, X, Check, Clock } from 'lucide-react';
import { playSound } from '@/lib/sound';

interface SaveLoadModalProps {
  isOpen: boolean;
  onClose: () => void;
  state: CompanyState;
  onLoadState: (loadedState: CompanyState) => void;
}

interface SaveSlot {
  id: string;
  name: string;
  timestamp: string;
  day: number;
  cash: number;
  state: CompanyState;
}

const STORAGE_KEY = 'companycraft_save_slots';

export const SaveLoadModal: React.FC<SaveLoadModalProps> = ({
  isOpen,
  onClose,
  state,
  onLoadState,
}) => {
  const [slots, setSlots] = useState<SaveSlot[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        console.error('Error loading save slots:', e);
      }
    }
    return [];
  });
  const [activeTab, setActiveTab] = useState<'save' | 'load'>('save');

  if (!isOpen) return null;

  const handleSaveToSlot = (slotIdx: number) => {
    const newSlot: SaveSlot = {
      id: `slot_${slotIdx}`,
      name: `${state.name} (Day ${state.day})`,
      timestamp: new Date().toLocaleString(),
      day: state.day,
      cash: state.cash,
      state
    };

    const updated = [...slots];
    updated[slotIdx] = newSlot;
    setSlots(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    playSound('cash');
    alert(`Saved game to Slot ${slotIdx + 1}!`);
  };

  const handleLoadFromSlot = (slot: SaveSlot) => {
    if (confirm(`Load saved state "${slot.name}" from ${slot.timestamp}?`)) {
      onLoadState(slot.state);
      playSound('level_up');
      onClose();
    }
  };

  const handleDeleteSlot = (slotIdx: number) => {
    const updated = [...slots];
    updated.splice(slotIdx, 1);
    setSlots(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  // Export JSON file
  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(state, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `${state.name.toLowerCase().replace(/\s+/g, '_')}_save_day${state.day}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Import JSON file
  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed.name && parsed.cash !== undefined) {
          onLoadState(parsed);
          playSound('level_up');
          onClose();
        } else {
          alert('Invalid save file structure.');
        }
      } catch (err) {
        alert('Failed to parse save file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div
      id="save_load_backdrop"
      className="fixed inset-0 bg-[#243324]/80 backdrop-blur-xs z-50 flex items-center justify-center p-4 select-none animate-fade-in"
    >
      <div
        id="save_load_card"
        className="bg-white max-w-lg w-full rounded-3xl p-6 sm:p-7 shadow-2xl border border-[#C7D3C0] space-y-5"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Save className="w-5 h-5 text-[#8FA28A]" />
            <h3 className="font-extrabold text-base text-[#243324]">
              Save & Load Game
            </h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-[#5A6B56] hover:text-[#243324]">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Controls */}
        <div className="flex bg-[#F7F4ED] p-1 rounded-xl border border-[#C7D3C0]">
          <button
            onClick={() => setActiveTab('save')}
            className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'save'
                ? 'bg-white text-[#243324] shadow-xs border border-[#C7D3C0]'
                : 'text-[#5A6B56] hover:text-[#243324]'
            }`}
          >
            Save Slots
          </button>
          <button
            onClick={() => setActiveTab('load')}
            className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'load'
                ? 'bg-white text-[#243324] shadow-xs border border-[#C7D3C0]'
                : 'text-[#5A6B56] hover:text-[#243324]'
            }`}
          >
            Load Saves
          </button>
        </div>

        {/* 3 Save Slots */}
        <div className="space-y-2.5">
          {[0, 1, 2].map((slotIdx) => {
            const slot = slots[slotIdx];

            return (
              <div
                key={slotIdx}
                className="p-3.5 rounded-2xl bg-[#F7F4ED] border border-[#C7D3C0] flex items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="font-bold text-[#243324]">
                    Slot {slotIdx + 1}: {slot ? slot.name : 'Empty Slot'}
                  </div>
                  {slot ? (
                    <div className="text-[10px] text-[#5A6B56] mt-0.5">
                      {slot.timestamp} · ${slot.cash?.toLocaleString()}
                    </div>
                  ) : (
                    <div className="text-[10px] text-[#5A6B56] mt-0.5">Ready to save current company</div>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  {activeTab === 'save' ? (
                    <button
                      onClick={() => handleSaveToSlot(slotIdx)}
                      className="px-3 py-1.5 rounded-xl bg-[#8FA28A] hover:bg-[#7D9178] text-white font-bold text-xs shadow-xs"
                    >
                      Save
                    </button>
                  ) : (
                    slot && (
                      <button
                        onClick={() => handleLoadFromSlot(slot)}
                        className="px-3 py-1.5 rounded-xl bg-[#8FA28A] hover:bg-[#7D9178] text-white font-bold text-xs shadow-xs"
                      >
                        Load
                      </button>
                    )
                  )}

                  {slot && (
                    <button
                      onClick={() => handleDeleteSlot(slotIdx)}
                      className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Export / Import Buttons */}
        <div className="pt-3 border-t border-[#C7D3C0] flex gap-2">
          <button
            onClick={handleExportJSON}
            className="flex-1 py-2 px-3 rounded-xl border border-[#C7D3C0] text-xs font-semibold text-[#243324] hover:bg-[#F7F4ED] flex items-center justify-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5 text-[#8FA28A]" />
            <span>Export JSON</span>
          </button>

          <label className="flex-1 py-2 px-3 rounded-xl border border-[#C7D3C0] text-xs font-semibold text-[#243324] hover:bg-[#F7F4ED] flex items-center justify-center gap-1.5 cursor-pointer">
            <Upload className="w-3.5 h-3.5 text-[#8FA28A]" />
            <span>Import JSON</span>
            <input type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
          </label>
        </div>
      </div>
    </div>
  );
};
