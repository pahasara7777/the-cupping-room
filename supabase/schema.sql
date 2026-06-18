-- The Cupping Room — Supabase schema
-- Run this in the Supabase SQL editor

create extension if not exists "uuid-ossp";

create table if not exists menu_items (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  category text not null check (category in ('espresso', 'pour-over', 'tea', 'food')),
  price numeric(10, 2) not null,
  tasting_notes text not null,
  origin text,
  process text,
  image_url text,
  available boolean not null default true
);

create table if not exists orders (
  id uuid primary key default uuid_generate_v4(),
  ticket_number text not null,
  items jsonb not null default '[]',
  status text not null default 'pending' check (status in ('pending', 'paid', 'preparing', 'ready', 'picked_up')),
  pickup_time text not null,
  total numeric(10, 2) not null,
  created_at timestamptz not null default now(),
  customer_email text
);

create table if not exists customers (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  email text not null unique,
  loyalty_points integer not null default 0
);

-- Row Level Security
alter table menu_items enable row level security;
alter table orders enable row level security;
alter table customers enable row level security;

create policy "Menu items are publicly readable"
  on menu_items for select using (true);

create policy "Orders can be inserted by anyone"
  on orders for insert with check (true);

create policy "Orders can be read by ticket id"
  on orders for select using (true);

-- Seed data
insert into menu_items (name, category, price, tasting_notes, origin, process, available) values
  ('Ethiopia Guji', 'pour-over', 5.50, 'Blueberry, jasmine, bergamot', 'Guji Zone, Ethiopia', 'Natural', true),
  ('Colombia Huila', 'pour-over', 5.00, 'Caramel, red apple, milk chocolate', 'Huila, Colombia', 'Washed', true),
  ('Kenya AA', 'pour-over', 6.00, 'Blackcurrant, grapefruit, winey', 'Nyeri, Kenya', 'Washed', true),
  ('Espresso', 'espresso', 3.50, 'Dark chocolate, hazelnut, dried fig', 'House blend', 'Medium roast', true),
  ('Cortado', 'espresso', 4.50, 'Velvety, balanced, low acidity', 'House blend', 'Medium roast', true),
  ('Flat White', 'espresso', 5.00, 'Silky microfoam, cocoa finish', 'House blend', 'Medium roast', true),
  ('Matcha Latte', 'tea', 5.50, 'Umami, sweet grass, creamy', 'Uji, Kyoto', 'Ceremonial grade', true),
  ('Hojicha', 'tea', 4.00, 'Toasted rice, warm caramel', 'Shizuoka, Japan', 'Roasted green tea', true),
  ('Morning Bun', 'food', 4.50, 'Orange zest, laminated layers', 'In-house bakery', 'Daily bake', true),
  ('Avocado Toast', 'food', 9.00, 'Sourdough, chili flake, lemon', 'Local bakery', 'To order', true)
on conflict do nothing;
