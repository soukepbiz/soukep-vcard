import Image from 'next/image'
import type { Profile } from '@/types/profile'

interface ProfileHeaderProps {
  profile: Profile
}

// Normalize legacy purple to brand blue
function resolveAccent(color: string | null) {
  if (!color || color === '#6366F1') return '#0099FF'
  return color
}

export function ProfileHeader({ profile }: ProfileHeaderProps) {
  const accent = resolveAccent(profile.accent_color)
  const coverRadius = (profile as any).cover_border_radius !== false ? 'rounded-b-3xl' : ''
  const avatarAlignment = (profile as any).avatar_alignment || 'center'

  const avatarPositionClass =
    avatarAlignment === 'left' ? 'left-6' :
    avatarAlignment === 'right' ? 'right-6' :
    'left-1/2 -translate-x-1/2'

  return (
    <div className="relative">
      {/* Cover — maintains 448:200 ratio on all screen sizes */}
      <div className={`w-full overflow-hidden relative ${coverRadius}`} style={{ aspectRatio: '448 / 200' }}>
        {profile.cover_url ? (
          <img
            src={profile.cover_url}
            alt="Couverture"
            className={`w-full h-full object-cover ${coverRadius}`}
          />
        ) : (
          <div
            className={`w-full h-full ${coverRadius}`}
            style={{
              background: `linear-gradient(135deg, ${accent} 0%, ${accent}99 50%, ${accent}44 100%)`,
            }}
          />
        )}
        <div className={`absolute inset-0 ${coverRadius} bg-gradient-to-t from-black/15 to-transparent`} />
      </div>

      {/* Avatar overlapping cover — position based on header alignment */}
      <div className={`absolute bottom-0 translate-y-[62%] ${avatarPositionClass}`}>
        <div
          className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-gray-100"
          style={{ border: '4px solid white', boxShadow: `0 4px 24px rgba(0,0,0,0.15), 0 0 0 2px ${accent}40` }}
        >
          {profile.avatar_url ? (
            <Image
              src={profile.avatar_url}
              alt={profile.full_name || profile.username}
              width={140}
              height={140}
              className="object-cover w-full h-full"
              priority
            />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center text-3xl font-bold text-white"
              style={{ background: `linear-gradient(135deg, ${accent}, ${accent}BB)` }}
            >
              {(profile.first_name || profile.full_name || profile.username)[0]?.toUpperCase()}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
