-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- PROFILES (Extends auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  full_name text,
  phone_number text,
  avatar_url text,
  role text default 'customer' check (role in ('customer', 'admin')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- MENU ITEMS
create table public.menu_items (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  description text,
  price decimal(10, 2) not null,
  image_url text,
  category text not null, -- e.g., 'Weekly Special', 'Snack', 'Traditional'
  is_available boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ORDERS
create table public.orders (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id),
  status text default 'pending' check (status in ('pending', 'paid', 'preparing', 'delivered', 'cancelled')),
  type text default 'delivery' check (type in ('delivery', 'pickup')),
  total_amount decimal(10, 2) not null,
  payment_reference text, -- Paystack reference
  delivery_address text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ORDER ITEMS
create table public.order_items (
  id uuid default uuid_generate_v4() primary key,
  order_id uuid references public.orders(id) on delete cascade not null,
  menu_item_id uuid references public.menu_items(id),
  quantity integer not null default 1,
  price_at_time decimal(10, 2) not null -- Store price in case menu changes
);

-- CUSTOM MEAL REQUESTS
create table public.custom_requests (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id),
  description text not null,
  dietary_requirements text,
  status text default 'pending' check (status in ('pending', 'quoted', 'approved', 'rejected')),
  admin_response text,
  quote_amount decimal(10, 2),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- EVENT INQUIRIES
create table public.event_inquiries (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  email text not null,
  phone text not null,
  event_date date not null,
  guest_count integer,
  details text,
  status text default 'new' check (status in ('new', 'contacted', 'booked')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS POLICIES (Basic Setup)
alter table public.profiles enable row level security;
alter table public.menu_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.custom_requests enable row level security;
alter table public.event_inquiries enable row level security;

-- Profiles: Users can view/edit their own
create policy "Users can view own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);

-- Menu: Public read, Admin write
create policy "Public can view menu" on public.menu_items for select using (true);

-- Orders: Users view own, Admin view all
create policy "Users can view own orders" on public.orders for select using (auth.uid() = user_id);
create policy "Users can create orders" on public.orders for insert with check (auth.uid() = user_id);

-- Storage (Buckets)
-- Note: You'll need to create a 'menu-images' bucket in Supabase Storage manually or via API.
