-- Add display and theme settings columns to profiles
ALTER TABLE IF EXISTS profiles
  ADD COLUMN IF NOT EXISTS cover_border_radius BOOLEAN DEFAULT true,
  ADD COLUMN IF NOT EXISTS header_alignment TEXT DEFAULT 'center',
  ADD COLUMN IF NOT EXISTS avatar_alignment TEXT DEFAULT 'center';
