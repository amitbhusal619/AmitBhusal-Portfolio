// lib/supabase.ts
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SUPABASE CLIENT — Ready for activation
// 
// STEP 1: Run → npm install @supabase/supabase-js
// STEP 2: Create project at https://supabase.com
// STEP 3: Add to .env.local:
//    NEXT_PUBLIC_SUPABASE_URL=your_project_url
//    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
// STEP 4: Uncomment the code below
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//
// import { createClient } from '@supabase/supabase-js'
//
// export const supabase = createClient(
//   process.env.NEXT_PUBLIC_SUPABASE_URL!,
//   process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
// )
//
// DATABASE SCHEMA — Run this SQL in Supabase SQL editor:
//
// CREATE TABLE projects (
//   id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
//   title text NOT NULL,
//   description text,
//   tech_stack text[],
//   image_url text,
//   live_url text,
//   github_url text,
//   category text,
//   featured boolean DEFAULT false,
//   created_at timestamptz DEFAULT now()
// );
//
// CREATE TABLE skills (
//   id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
//   name text NOT NULL,
//   category text,
//   level integer CHECK (level BETWEEN 0 AND 100),
//   icon_url text
// );
//
// CREATE TABLE messages (
//   id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
//   name text NOT NULL,
//   email text NOT NULL,
//   message text NOT NULL,
//   read boolean DEFAULT false,
//   created_at timestamptz DEFAULT now()
// );
//
// CREATE TABLE profile (
//   id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
//   bio text,
//   tagline text,
//   updated_at timestamptz DEFAULT now()
// );
