/*
  # Remove tags column from trades table

  1. Changes
    - Remove `tags` column from trades table
    - This simplifies the trade model as per user requirements
*/

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'trades' AND column_name = 'tags'
  ) THEN
    ALTER TABLE trades DROP COLUMN tags;
  END IF;
END $$;