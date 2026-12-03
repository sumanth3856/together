import React, { useState } from 'react';
import { useUIStore } from '../../store/useUIStore';
import { useRoomStore } from '../../store/useRoomStore';
import { useSocket } from '../../hooks/useSocket';
import { UserProfileModal } from '../profile/UserProfileModal';
import { ConfirmationModal } from '../common/ConfirmationModal';

export function RoomHeader({ onLeaveRoom, roomId, user }) {
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [showLeaveConfirm, setShowLeaveConfirm] = useState(false);
  const setToastNotification = useUIStore(state => state.setToastNotification);
  const hostId = useRoomStore(state => state.roomState?.hostId);

  const isHost = hostId === user?.id;

  const handleCopyCode = () => {
    if (!roomId) return;
    navigator.clipboard.writeText(roomId);
    setToastNotification({ type: 'success', message: 'Room code copied to clipboard' });
  };

  const userAvatar = user?.user_metadata?.avatar_url || user?.user_metadata?.picture || user?.user_metadata?.image || null;
  const initial = user?.user_metadata?.full_name ? user.user_metadata.full_name.charAt(0).toUpperCase() : (user?.email?.charAt(0).toUpperCase() || 'U');
  const theme = useUIStore(state => state.theme);
  const toggleTheme = useUIStore(state => state.toggleTheme);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-surface-container-lowest border-b border-outline-variant h-16 flex md:grid md:grid-cols-[1fr_auto_1fr] items-center justify-between md:justify-items-stretch gap-2 sm:gap-4 px-4 md:px-8">
        
        {/* Left: Brand */}
        <a href="/" aria-label="Being Us – home"
          className="flex items-center gap-2 justify-self-start min-w-0">
            <span className="material-symbols-outlined text-primary text-[20px] fill-1 shrink-0">play_circle</span>
            <span className="text-base font-semibold tracking-tight text-on-background truncate">Being Us</span>
        </a>

        {/* Center: Room Code */}
        {roomId && (
          <div className="flex items-center md:justify-self-center min-w-0 mx-1 sm:mx-4">
              <button 
                onClick={handleCopyCode}
                title="Click to copy room code"
                aria-label={`Copy room code ${roomId}`}
                className="bg-surface-container hover:bg-surface-container-high transition-colors duration-150 px-3 py-1.5 rounded-lg border border-outline-variant hover:border-outline flex items-center gap-2 group active:scale-[0.98]"
              >
                  <span className="hidden sm:inline text-xs font-medium text-on-surface-muted whitespace-nowrap">Room</span>
                  <span className="font-mono font-medium text-primary text-sm sm:text-base tracking-wider whitespace-nowrap select-all tabular-nums">{roomId}</span>
                  <span className="material-symbols-outlined text-[15px] text-on-surface-muted group-hover:text-on-surface transition-colors shrink-0">content_copy</span>
              </button>
          </div>
        )}

        {/* Right: Actions */}
        <div className="flex items-center gap-2 justify-self-end shrink-0 min-w-0">
            {/* Global Theme Toggle */}
            <button
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-surface-container text-on-surface-variant hover:text-on-background flex items-center justify-center transition-colors duration-150 border border-outline-variant active:scale-[0.98]"
            >
              <span className="material-symbols-outlined text-[18px]">
                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            {user && (
              <button 
                onClick={() => setIsProfileModalOpen(true)}
                title={`Profile: ${user.user_metadata?.full_name || user.email || 'User'}`}
                aria-label="Open User Profile"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-surface-container text-on-surface flex items-center justify-center font-medium hover:border-outline transition-colors duration-150 border border-outline-variant text-sm active:scale-[0.98] overflow-hidden"
              >
                  {userAvatar ? (
                    <img
                      src={userAvatar}
                      alt={user.user_metadata?.full_name || 'Profile'}
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        if (e.currentTarget.nextSibling) e.currentTarget.nextSibling.style.display = 'flex';
                      }}
                      className="w-full h-full object-cover"
                    />
                  ) : null}
                  <span style={{ display: userAvatar ? 'none' : 'flex' }}>
                    {initial}
                  </span>
              </button>
            )}
            
            <button 
              onClick={() => setShowLeaveConfirm(true)}
              title={isHost ? "Disband and leave room" : "Leave room"}
              aria-label={isHost ? "Disband and leave room" : "Leave room"}
              className="btn btn-secondary h-8 sm:h-9 px-3 hover:bg-error hover:text-on-error hover:border-error text-xs sm:text-sm"
            >
                <span className="material-symbols-outlined text-[16px]">logout</span>
                <span className="hidden sm:inline">Leave</span>
            </button>
        </div>
      </header>

      {isProfileModalOpen && (
        <UserProfileModal 
          isOpen={isProfileModalOpen}
          user={user} 
          onClose={() => setIsProfileModalOpen(false)} 
        />
      )}

      {showLeaveConfirm && (
        <ConfirmationModal
          title={isHost ? "Disband Room" : "Leave Room"}
          message={isHost ? "As the host, leaving will disband the room for everyone. Are you sure?" : "Are you sure you want to leave this room?"}
          confirmText="Leave"
          cancelText="Cancel"
          variant="danger"
          onConfirm={() => {
            setShowLeaveConfirm(false);
            onLeaveRoom();
          }}
          onCancel={() => setShowLeaveConfirm(false)}
        />
      )}
    </>
  );
}
