/*
  # Create trades table for trading journal

  1. New Tables
    - `trades`
      - `id` (uuid, primary key)
      - `date` (date) - Trade execution date
      - `symbol` (text) - Trading symbol/ticker
      - `type` (text) - Trade type: 'long' or 'short'
      - `entry_price` (numeric) - Entry price
      - `exit_price` (numeric) - Exit price
      - `quantity` (numeric) - Number of shares/contracts
      - `profit_loss` (numeric) - Profit or loss amount
      - `notes` (text) - Optional trade notes
      - `tags` (text[]) - Optional tags for categorization
      - `created_at` (timestamptz) - Record creation timestamp
      
  2. Security
    - Enable RLS on `trades` table
    - Add policy for public access (no auth required)
    
  3. Indexes
    - Index on date for efficient calendar queries
*/

CREATE TABLE IF NOT EXISTS trades (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  date date NOT NULL DEFAULT CURRENT_DATE,
  symbol text NOT NULL,
  type text NOT NULL CHECK (type IN ('long', 'short')),
  entry_price numeric NOT NULL,
  exit_price numeric NOT NULL,
  quantity numeric NOT NULL DEFAULT 1,
  profit_loss numeric NOT NULL,
  notes text DEFAULT '',
  tags text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS trades_date_idx ON trades(date DESC);

ALTER TABLE trades ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view trades"
  ON trades
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can insert trades"
  ON trades
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can update trades"
  ON trades
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete trades"
  ON trades
  FOR DELETE
  TO anon
  USING (true);